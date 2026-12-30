create function private.raise_error(p_code text, p_message text, p_status integer default 400)
returns void
language plpgsql
set search_path = ''
as $$
begin
  raise sqlstate 'PGRST' using
    message = json_build_object('code', p_code, 'message', p_message)::text,
    detail = json_build_object('status', p_status, 'headers', json_build_object())::text;
end;
$$;

grant execute on function private.raise_error(text, text, integer) to authenticated, service_role;
