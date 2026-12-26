-- #593 count_step : ouvert sans compte, additionne par jour, refuse une étape inconnue ; la table reste fermée.
\set ON_ERROR_STOP on
begin;
delete from public.funnel_daily;
set local role anon;
select public.count_step('init_done');
select public.count_step('init_done');
select public.count_step('grid_later');
do $$ begin
  begin perform public.count_step('autre'); raise exception 'étape inconnue acceptée';
  exception when check_violation then null; end;
  begin perform 1 from public.funnel_daily; raise exception 'lecture directe acceptée';
  exception when insufficient_privilege then null; end;
  begin insert into public.funnel_daily values (current_date, 'init_done', 99); raise exception 'écriture directe acceptée';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
do $$ begin
  if (select total from public.funnel_daily where step = 'init_done') <> 2
     or (select total from public.funnel_daily where step = 'grid_later') <> 1
  then raise exception 'totaux faux'; end if;
end $$;
rollback;
\echo 'SQL funnel tests passed'
