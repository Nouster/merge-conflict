-- Ajuster la difficulté avec les parties déjà enregistrées. Lecture seule, à lancer à la main dans
-- Supabase → SQL Editor, une requête à la fois (l'éditeur n'affiche que le dernier résultat). Ce n'est pas une migration.
-- Les requêtes A à D lisent les totaux anonymes de #805, dans l'ordre de lecture : pannes, élan, abandons, mots.
-- « pas assez de données » : moins de 30 premières parties (ou grilles finies) sur la ligne.
-- Les requêtes 1 à 3 lisent les parties terminées : les abandons n'y sont pas, la durée inclut l'inactivité
-- (d'où la médiane), et word_times_ms ne dit pas de quel mot il s'agit.
-- Un mot n'est désigné que par sa grille et son rang (à partir de 0) : ne jamais joindre son texte ni son indice,
-- et ne jamais coller un résultat dans le dépôt ou dans les journaux de la CI, qui sont publics.
-- Droit d'opposition (voir la page de confidentialité) : ajouter « pseudo#numéro » à la liste `opposes`
-- de CHAQUE requête avant de la lancer. Ne pas enregistrer cette liste dans le dépôt, qui est public.

-- A. Erreurs techniques des 30 derniers jours : à corriger avant de juger une grille.
select name, position, app, device, sum(total) as fois, max(day) as derniere_fois
from public.error_daily
where day > current_date - 30
group by name, position, app, device
order by fois desc
limit 50;

-- B. Élan : après une grille finie, une autre est-elle lancée dans les 10 minutes ? Par niveau.
select level as niveau,
       coalesce(sum(total) filter (where step = 'finished'), 0) as grilles_finies,
       coalesce(sum(total) filter (where step = 'next'), 0) as suivies_d_une_autre,
       case when coalesce(sum(total) filter (where step = 'finished'), 0) < 30 then 'pas assez de données'
            else round(100.0 * coalesce(sum(total) filter (where step = 'next'), 0) / sum(total) filter (where step = 'finished')) || ' %'
       end as elan
from public.momentum_daily
group by level
order by level;

-- C. Par grille (première partie) : combien la finissent, et dans quel quart on la quitte le plus.
with g as (
  select grid_id, version,
         coalesce(sum(total) filter (where step = 0), 0) as lancees,
         coalesce(sum(total) filter (where step = 25), 0) as q25,
         coalesce(sum(total) filter (where step = 50), 0) as q50,
         coalesce(sum(total) filter (where step = 75), 0) as q75,
         coalesce(sum(total) filter (where step = 100), 0) as finies
  from public.grid_daily
  group by grid_id, version
)
select g.grid_id, g.version, lancees, q25, q50, q75, finies,
       case when lancees < 30 then 'pas assez de données' else round(100.0 * finies / lancees) || ' %' end as taux_de_fin,
       case when lancees >= 30 then (
         select quart from (values ('0-25 %', lancees - q25), ('25-50 %', q25 - q50), ('50-75 %', q50 - q75), ('75 % à la fin', q75 - finies)) p(quart, perdus)
         order by perdus desc limit 1) end as quart_le_plus_quitte
from g
order by (lancees >= 30) desc, finies::numeric / nullif(lancees, 0), lancees desc;

-- D. Mots qui bloquent (première partie) : révélés ou encore vides à 75 %.
--    Les parts sont calculées sur les premières parties de la grille (les erreurs : en moyenne par partie lancée).
with g as (
  select grid_id, version,
         coalesce(sum(total) filter (where step = 0), 0) as lancees,
         coalesce(sum(total) filter (where step = 75), 0) as a_75
  from public.grid_daily
  group by grid_id, version
),
w as (
  select grid_id, version, word, sum(solo) as solo, sum(helped) as aides, sum(revealed) as reveles,
         sum(errors) as erreurs, sum(open_at_75) as vides_a_75
  from public.word_daily
  group by grid_id, version, word
)
select w.grid_id, w.version, w.word as rang_du_mot, g.lancees,
       case when g.lancees < 30 then 'pas assez de données' else round(100.0 * w.vides_a_75 / nullif(g.a_75, 0)) || ' %' end as vide_a_75,
       case when g.lancees >= 30 then round(100.0 * w.reveles / g.lancees) end as revele_pct,
       case when g.lancees >= 30 then round(100.0 * w.aides / g.lancees) end as aide_pct,
       case when g.lancees >= 30 then round(100.0 * w.solo / g.lancees) end as seul_pct,
       case when g.lancees >= 30 then round(w.erreurs::numeric / g.lancees, 2) end as erreurs_par_partie
from w
join g using (grid_id, version)
order by (g.lancees >= 30) desc,
         greatest(w.vides_a_75::numeric / nullif(g.a_75, 0), w.reveles::numeric / nullif(g.lancees, 0)) desc nulls last
limit 100;

-- 1. Par grille, premier essai de chaque joueur sur la version en cours.
--    Les grilles les plus dures : durée médiane haute, score et checks bas.
--    checks = checks gagnés à l'écran de fin (0 à 3, « Grille finie » est gagné d'office) : haut = partie réussie.
with opposes(nom) as (values (''))
select g.branch, r.grid_id,
       count(*) as joueurs,
       round((percentile_cont(0.5) within group (order by r.duration_ms) / 1000)::numeric) as duree_mediane_s,
       round((percentile_cont(0.5) within group (order by 100.0 * r.score / g.max_score))::numeric) as score_median_pct,
       round(avg(r.checks), 2) as checks_gagnes_moy,
       round(100.0 * count(*) filter (where r.checks = 3) / count(*)) as trois_checks_pct,
       count(*) filter (where r.is_duel) as en_duel
from public.runs r
join public.grids g on g.id = r.grid_id and g.version = r.grid_version
join public.players p on p.id = r.player_id
where not r.hidden
  and p.pseudo || '#' || p.tag not in (select nom from opposes)
  and not exists (select 1 from public.runs o where o.player_id = r.player_id and o.grid_id = r.grid_id
                  and o.grid_version = r.grid_version and o.attempt < r.attempt)
group by g.branch, r.grid_id
order by duree_mediane_s desc;

-- 2. Retour des joueurs, par semaine de première partie (heure de Paris) : combien rejouent un autre jour.
with opposes(nom) as (values ('')),
jours as (
  select distinct r.player_id, (r.created_at at time zone 'Europe/Paris')::date as jour
  from public.runs r
  join public.players p on p.id = r.player_id
  where not r.hidden and p.pseudo || '#' || p.tag not in (select nom from opposes)
),
joueurs as (
  select j.player_id, f.debut,
         bool_or(j.jour = f.debut + 1) as le_lendemain,
         bool_or(j.jour between f.debut + 1 and f.debut + 7) as sous_7_jours,
         count(*) as jours_joues
  from jours j
  join (select player_id, min(jour) as debut from jours group by player_id) f using (player_id)
  group by j.player_id, f.debut
)
select date_trunc('week', debut)::date as semaine,
       count(*) as nouveaux_joueurs,
       count(*) filter (where le_lendemain) as revenus_le_lendemain,
       count(*) filter (where sous_7_jours) as revenus_sous_7_jours,
       round(avg(jours_joues), 1) as jours_joues_moy
from joueurs
group by 1
order by 1 desc;
-- Les semaines de moins de 7 jours d'ancienneté sont encore incomplètes.

-- 3. Après git init, combien lancent une grille ? Totaux anonymes (table funnel_daily), par semaine du tutoriel.
--    Une grille lancée « plus tard » compte dans la semaine où elle est lancée : lire surtout le cumul.
select coalesce(date_trunc('week', day)::date::text, 'total') as semaine,
       coalesce(sum(total) filter (where step = 'init_done'), 0) as tutos_finis,
       coalesce(sum(total) filter (where step = 'grid_same_visit'), 0) as grille_tout_de_suite,
       coalesce(sum(total) filter (where step = 'grid_later'), 0) as grille_plus_tard,
       round(100.0 * sum(total) filter (where step <> 'init_done') / nullif(sum(total) filter (where step = 'init_done'), 0)) as pct_lancent_une_grille
from public.funnel_daily
group by rollup (date_trunc('week', day))
order by date_trunc('week', day) desc nulls first;
