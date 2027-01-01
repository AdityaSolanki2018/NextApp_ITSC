begin;
create table public.customer_queries (
 id serial primary key, name varchar(100) not null, email varchar(255) not null,
 subject varchar(200), message text not null, is_read boolean default false,
 created_at timestamp default current_timestamp
);
create table public.page_views (
 id serial primary key, path varchar(255) not null, referrer varchar(255),
 device_type varchar(20), visited_at timestamp default current_timestamp
);
alter table public.customer_queries enable row level security;
alter table public.page_views enable row level security;
create index on public.page_views (visited_at);
commit;
