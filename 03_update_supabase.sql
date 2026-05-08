alter table public.capturas_planes
add column if not exists estado text default 'Pendiente';

create policy "Permitir update anónimo a capturas_planes" 
on public.capturas_planes for update 
to anon 
using (true);

create policy "Permitir delete anónimo a capturas_planes" 
on public.capturas_planes for delete 
to anon 
using (true);
