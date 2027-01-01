-- Chaque table, vue et colonne du schéma public a sa description.
do $$
declare missing text;
begin
  select string_agg(c.relname || coalesce('.' || a.attname, ''), ', ') into missing
  from pg_class c
  left join lateral (
    select null::name as attname, 0 as attnum
    union all
    select attname, attnum from pg_attribute where attrelid = c.oid and attnum > 0 and not attisdropped
  ) a on true
  where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p', 'v', 'm')
    and coalesce(case when a.attnum = 0 then obj_description(c.oid, 'pg_class') else col_description(c.oid, a.attnum) end, '') = '';
  if missing is not null then raise exception 'missing comment on: %', missing; end if;
end $$;
