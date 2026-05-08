alter table public.capturas_planes
add column if not exists nombre_cliente text,
add column if not exists telefono_cliente text,
add column if not exists correo_cliente text;
