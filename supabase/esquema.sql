-- =========================================================
-- Prueba / NUMERO UNO MOTOS — esquema de Supabase
-- Pegar completo en Supabase → SQL Editor → Run
-- =========================================================

-- Perfiles de usuario (uno por cuenta). Roles: admin | vendedor | pendiente
create table if not exists public.perfiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  nombre text,
  rol text not null default 'pendiente' check (rol in ('admin', 'vendedor', 'pendiente')),
  creado timestamptz not null default now()
);

create or replace function public.mi_rol() returns text
language sql stable security definer set search_path = public as $$
  select rol from public.perfiles where id = auth.uid()
$$;

-- Al crear una cuenta: la PRIMERA queda como admin, las demás "pendiente" hasta que el admin las apruebe
create or replace function public.nuevo_perfil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.perfiles (id, email, nombre, rol)
  values (new.id, new.email,
          coalesce(nullif(new.raw_user_meta_data->>'nombre', ''), split_part(new.email, '@', 1)),
          case when not exists (select 1 from public.perfiles) then 'admin' else 'pendiente' end);
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.nuevo_perfil();

-- Datos del sistema: cada registro (cliente, producto, venta, movimiento de caja...) es una fila
create table if not exists public.registros (
  coleccion text not null,
  id text not null,
  data jsonb not null,
  actualizado timestamptz not null default now(),
  actualizado_por uuid default auth.uid(),
  primary key (coleccion, id)
);

-- Registro de actividad (auditoría): solo el admin lo puede ver
create table if not exists public.actividad (
  id bigint generated always as identity primary key,
  ts timestamptz not null default now(),
  usuario_id uuid default auth.uid(),
  usuario text,
  modulo text,
  accion text,
  detalle text
);
create index if not exists actividad_ts on public.actividad (ts desc);

-- Numeración correlativa sin repetidos aunque vendan dos cajas a la vez
create table if not exists public.contadores (nombre text primary key, valor bigint not null);
create or replace function public.siguiente_numero(p_nombre text, p_minimo bigint) returns bigint
language plpgsql security definer set search_path = public as $$
declare v bigint;
begin
  if coalesce(public.mi_rol(), '') not in ('admin', 'vendedor') then raise exception 'sin permiso'; end if;
  insert into public.contadores (nombre, valor) values (p_nombre, p_minimo + 1)
  on conflict (nombre) do update set valor = greatest(public.contadores.valor, p_minimo) + 1
  returning valor into v;
  return v;
end $$;

-- Seguridad (Row Level Security)
alter table public.perfiles enable row level security;
alter table public.registros enable row level security;
alter table public.actividad enable row level security;
alter table public.contadores enable row level security;

drop policy if exists "perfiles_ver" on public.perfiles;
create policy "perfiles_ver" on public.perfiles for select to authenticated using (true);
drop policy if exists "perfiles_admin_mod" on public.perfiles;
create policy "perfiles_admin_mod" on public.perfiles for update to authenticated
  using (public.mi_rol() = 'admin') with check (public.mi_rol() = 'admin');
drop policy if exists "perfiles_admin_del" on public.perfiles;
create policy "perfiles_admin_del" on public.perfiles for delete to authenticated using (public.mi_rol() = 'admin');

drop policy if exists "reg_ver" on public.registros;
create policy "reg_ver" on public.registros for select to authenticated using (public.mi_rol() in ('admin', 'vendedor'));
drop policy if exists "reg_ins" on public.registros;
create policy "reg_ins" on public.registros for insert to authenticated with check (public.mi_rol() in ('admin', 'vendedor'));
drop policy if exists "reg_mod" on public.registros;
create policy "reg_mod" on public.registros for update to authenticated
  using (public.mi_rol() in ('admin', 'vendedor')) with check (public.mi_rol() in ('admin', 'vendedor'));
drop policy if exists "reg_del" on public.registros;
create policy "reg_del" on public.registros for delete to authenticated using (public.mi_rol() = 'admin');

drop policy if exists "act_ins" on public.actividad;
create policy "act_ins" on public.actividad for insert to authenticated with check (public.mi_rol() in ('admin', 'vendedor'));
drop policy if exists "act_ver" on public.actividad;
create policy "act_ver" on public.actividad for select to authenticated using (public.mi_rol() = 'admin');

-- Permisos de la API
grant usage on schema public to authenticated;
grant select, update, delete on public.perfiles to authenticated;
grant select, insert, update, delete on public.registros to authenticated;
grant select, insert on public.actividad to authenticated;
grant execute on function public.siguiente_numero(text, bigint) to authenticated;
grant execute on function public.mi_rol() to authenticated;

-- Actualización en tiempo real entre computadoras
do $$ begin
  alter publication supabase_realtime add table public.registros;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.actividad;
exception when duplicate_object then null; end $$;

-- =========================================================
-- Apariencia (nombre, logo, colores de la pantalla de ingreso)
-- Se puede LEER sin iniciar sesión (para mostrar la pantalla de ingreso);
-- solo el administrativo la puede modificar.
-- =========================================================
create table if not exists public.apariencia (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);
alter table public.apariencia enable row level security;
drop policy if exists "apariencia_ver" on public.apariencia;
create policy "apariencia_ver" on public.apariencia for select to anon, authenticated using (true);
drop policy if exists "apariencia_ins" on public.apariencia;
create policy "apariencia_ins" on public.apariencia for insert to authenticated with check (public.mi_rol() = 'admin');
drop policy if exists "apariencia_mod" on public.apariencia;
create policy "apariencia_mod" on public.apariencia for update to authenticated
  using (public.mi_rol() = 'admin') with check (public.mi_rol() = 'admin');
grant select on public.apariencia to anon, authenticated;
grant insert, update on public.apariencia to authenticated;
insert into public.apariencia (id, data) values ('general', '{"empresa": "Misael", "nombreSistema": "MJJJ"}')
  on conflict (id) do update set data = public.apariencia.data || excluded.data;
