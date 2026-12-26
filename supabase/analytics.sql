-- Ajuster la difficulté avec les parties déjà enregistrées. Lecture seule, à lancer à la main dans
-- Supabase → SQL Editor, une requête à la fois (l'éditeur n'affiche que le dernier résultat). Ce n'est pas une migration.
-- Limites : seules les grilles terminées arrivent ici (les abandons sont invisibles), la durée inclut
-- l'inactivité (d'où la médiane), et word_times_ms ne dit pas de quel mot il s'agit.
-- Droit d'opposition (voir la page de confidentialité) : ajouter « pseudo#numéro » à la liste `opposes`
-- de CHAQUE requête avant de la lancer. Ne pas enregistrer cette liste dans le dépôt, qui est public.

-- 1. Par grille, premier essai de chaque joueur sur la version en cours.
--    Les grilles les plus dures : durée médiane et vérifications hautes, score bas.
with opposes(nom) as (values (''))
select g.branch, r.grid_id,
       count(*) as joueurs,
       round((percentile_cont(0.5) within group (order by r.duration_ms) / 1000)::numeric) as duree_mediane_s,
       round((percentile_cont(0.5) within group (order by 100.0 * r.score / g.max_score))::numeric) as score_median_pct,
       round(avg(r.checks), 2) as verifications_moy,
       round(100.0 * count(*) filter (where r.checks > 0) / count(*)) as joueurs_qui_verifient_pct,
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
