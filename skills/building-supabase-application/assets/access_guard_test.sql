begin;
create extension if not exists pgtap with schema extensions;
select plan(2);

create temp table allowed (hole text, object text, reason text not null);
-- insert into allowed values ('<hole>', '<object>', '<why it is safe>');

create temp view found as
select 'open to signed-out visitors' as hole, c.oid::regclass::text as object
from pg_class c
where c.relnamespace in ('public'::regnamespace, 'private'::regnamespace)
  and c.relkind in ('r', 'p', 'v', 'm', 'f')
  and (has_any_column_privilege('anon', c.oid, 'select, insert, update')
    or has_table_privilege('anon', c.oid, 'delete, truncate'))
union all
select 'open to signed-out visitors', p.oid::regprocedure::text
from pg_proc p
where p.pronamespace in ('public'::regnamespace, 'private'::regnamespace)
  and has_function_privilege('anon', p.oid, 'execute')
union all
select 'every field can be changed', c.oid::regclass::text
from pg_class c
where c.relnamespace in ('public'::regnamespace, 'private'::regnamespace)
  and c.relkind in ('r', 'p')
  and has_table_privilege('authenticated', c.oid, 'update, truncate')
union all
select 'runs past row rules', p.oid::regprocedure::text
from pg_proc p
where p.pronamespace in ('public'::regnamespace, 'private'::regnamespace)
  and p.prosecdef
  and has_function_privilege('authenticated', p.oid, 'execute')
union all
select 'rule never checks the caller', format('%I.%I: %s', schemaname, tablename, policyname)
from pg_policies
where schemaname in ('public', 'private', 'storage')
  and (qual !~ '(auth|private)\.' or with_check !~ '(auth|private)\.');

select is_empty(
  'select hole, object from found except select hole, object from allowed',
  'nothing is open without a reason'
);
select is_empty(
  'select hole, object from allowed except select hole, object from found',
  'every exception is still needed'
);

select * from finish();
rollback;
