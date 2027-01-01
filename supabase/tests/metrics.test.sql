-- #805 Mesures anonymes : ouvertes sans compte, entrées bornées, totaux justes, tables fermées.
\set ON_ERROR_STOP on
begin;
delete from public.momentum_daily;
delete from public.grid_daily;
delete from public.word_daily;
delete from public.error_daily;
insert into public.grids (id, branch, version, max_score, min_duration_ms) values ('metrics-1', 'git', 4, 1000, 1000)
on conflict (id) do nothing;
set local role anon;
select public.count_momentum(1, 'finished');
select public.count_momentum(1, 'next');
select public.count_momentum(1, 'finished');
select public.count_grid('metrics-1', 4, array[0], '[]');
select public.count_grid('metrics-1', 4, array[25, 25], '[{"i":0,"r":"solo"},{"i":1,"e":2},{"i":1,"e":2}]');
select public.count_grid('metrics-1', 4, array[]::int[], '[{"i":1,"r":"help","e":1,"o":1},{"i":2,"r":"revealed"}]');
select public.count_error('abc1234', 'phone', 'TypeError', 'index-a1.js:1:200');
select public.count_error('abc1234', 'phone', 'TypeError', 'index-a1.js:1:200');
do $$
declare q text;
begin
  foreach q in array array[
    $q$select public.count_momentum(4, 'finished')$q$,
    $q$select public.count_momentum(1, 'autre')$q$,
    $q$select public.count_grid('inconnue', 4, array[0], '[]')$q$,
    $q$select public.count_grid('metrics-1', 5, array[0], '[]')$q$,
    $q$select public.count_grid('metrics-1', 4, array[10], '[]')$q$,
    $q$select public.count_grid('metrics-1', 4, array[0,0,0,0,0,0], '[]')$q$,
    $q$select public.count_grid('metrics-1', 4, array[0], '{}')$q$,
    $q$select public.count_grid('metrics-1', 4, array[0], '[{"i":64}]')$q$,
    $q$select public.count_grid('metrics-1', 4, array[0], '[{"i":0,"e":51}]')$q$,
    $q$select public.count_grid('metrics-1', 4, array[0], '[{"i":0,"r":"MOT"}]')$q$,
    $q$select public.count_grid('metrics-1', 4, array[0], (select jsonb_agg(jsonb_build_object('i', 0)) from generate_series(1, 65)))$q$,
    $q$select public.count_error('abc1234', 'phone', 'Error: secret', '')$q$,
    $q$select public.count_error('abc1234', 'phone', 'Error', 'https://x.dev/#/a:1:1')$q$,
    $q$select public.count_error('abc1234', 'montre', 'Error', '')$q$,
    $q$select 1 from public.word_daily$q$,
    $q$select 1 from public.error_daily$q$,
    $q$insert into public.grid_daily values (current_date, 'metrics-1', 4, 0, 9)$q$,
    $q$update public.momentum_daily set total = 0$q$
  ] loop
    begin
      execute q;
    exception when others then continue;
    end;
    raise exception 'accepté : %', q;
  end loop;
end $$;
reset role;
do $$ begin
  if (select total from public.momentum_daily where step = 'finished') <> 2
     or (select total from public.momentum_daily where step = 'next') <> 1
     or (select sum(total) from public.grid_daily) <> 2
     or (select (solo, errors) from public.word_daily where word = 0) is distinct from row(1::bigint, 0::bigint)
     or (select (helped, errors, open_at_75) from public.word_daily where word = 1) is distinct from row(1::bigint, 3::bigint, 1::bigint)
     or (select revealed from public.word_daily where word = 2) <> 1
     or (select total from public.error_daily) <> 2
  then raise exception 'totaux faux'; end if;
end $$;
rollback;
\echo 'SQL metrics tests passed'
