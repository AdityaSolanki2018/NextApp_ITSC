create schema if not exists private;
create function private.itsc_access() returns boolean language sql stable set search_path='' as $$
 select encode(sha256(convert_to(current_setting('request.headers',true)::json->>'x-itsc-token','UTF8')),'hex') = 'f6220d60d5ac7661cefdcbdb5b27d0de513cf198ca4355c51821b720170361ee'
$$;
grant usage on schema private to anon;
grant select,insert,delete,update on public.customer_queries to anon;
grant select,insert on public.page_views to anon;
grant usage on sequence public.customer_queries_id_seq, public.page_views_id_seq to anon;
create policy server_queries on public.customer_queries for all to anon
 using ((select private.itsc_access())) with check ((select private.itsc_access()));
create policy server_views on public.page_views for select to anon using ((select private.itsc_access()));
create policy server_track on public.page_views for insert to anon with check ((select private.itsc_access()));
create function public.itsc_traffic(days integer) returns jsonb language sql stable security invoker set search_path='' as $$
 with period as (select current_date - case when days=30 then 29 else 6 end as start_date),
 recent as (select * from public.page_views,period where visited_at>=start_date),
 daily as (select p.start_date+i as day,count(id) views from period p
 cross join lateral generate_series(0,current_date-p.start_date) i
 left join recent r on r.visited_at::date=p.start_date+i group by 1 order by 1),
 pages as (select path label,count(*) views from recent group by 1 order by 2 desc),
 devices as (select device_type label,count(*) views from recent group by 1 order by 2 desc)
 select jsonb_build_object('total',(select count(*) from public.page_views),
 'daily',(select jsonb_agg(daily order by day) from daily),
 'pages',coalesce((select jsonb_agg(pages) from pages),'[]'),
 'devices',coalesce((select jsonb_agg(devices) from devices),'[]'))
$$;
