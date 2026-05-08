-- 1. Crear tabla para guardar las capturas
create table if not exists public.capturas_planes (
    id uuid default gen_random_uuid() primary key,
    plan_id text not null,
    plan_nombre text not null,
    respuestas jsonb not null,
    archivo_adjunto_url text,
    fecha_captura timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Habilitar RLS (Row Level Security) y permitir inserts anónimos
alter table public.capturas_planes enable row level security;

-- Política para que cualquier usuario pueda guardar un formulario
create policy "Permitir inserts anónimos a capturas_planes" 
on public.capturas_planes for insert 
to anon 
with check (true);

-- Política opcional para que puedas leer los datos sin autenticación (si lo necesitas)
create policy "Permitir lectura anónima a capturas_planes" 
on public.capturas_planes for select 
to anon 
using (true);

-- 3. Crear el bucket de Storage para los archivos
insert into storage.buckets (id, name, public) 
values ('archivos_clientes', 'archivos_clientes', true)
on conflict (id) do nothing;

-- 4. Habilitar políticas de Storage para que cualquiera pueda subir archivos (PDF, JPG, PNG)
create policy "Permitir uploads anónimos en archivos_clientes"
on storage.objects for insert 
to anon
with check ( bucket_id = 'archivos_clientes' );

create policy "Permitir lectura anónima en archivos_clientes"
on storage.objects for select 
to anon
using ( bucket_id = 'archivos_clientes' );
