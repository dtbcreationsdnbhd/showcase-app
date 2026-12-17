  -- Whole database. Run once in the Supabase SQL Editor.
  -- Re-running this file keeps existing rows.
  -- Local and Vercel Preview use the staging_* tables.
  -- Vercel Production uses the production_* tables.

  -- ---------------------------------------------------------------------------
  -- Showcase projects
  -- Visitors may read rows. Signed-in back-office users may insert, update, and delete.
  -- Images and videos go in the public project-images bucket (50 MB cap; Free plan).
  -- ---------------------------------------------------------------------------

  create table if not exists public.staging_projects (
    id uuid primary key default gen_random_uuid(),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    name text not null, 
    category text not null,
    tags text[] not null,
    challenge text not null,
    solution text not null,
    main_image_url text not null,
    detail_image_urls text[] not null
  );

  create table if not exists public.production_projects (
    id uuid primary key default gen_random_uuid(),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    name text not null,
    category text not null,
    tags text[] not null,
    challenge text not null,
    solution text not null,
    main_image_url text not null,
    detail_image_urls text[] not null
  );

  -- Keeps an older run of this file working: one detail_image_url becomes detail_image_urls.
  alter table public.staging_projects add column if not exists updated_at timestamptz not null default now();
  alter table public.production_projects add column if not exists updated_at timestamptz not null default now();
  alter table public.staging_projects add column if not exists detail_image_urls text[];
  alter table public.production_projects add column if not exists detail_image_urls text[];
  -- Top-level category: digital_tools | service | website_designs | platform_creation
  alter table public.staging_projects add column if not exists category text;
  alter table public.production_projects add column if not exists category text;
  update public.staging_projects
  set category = 'website_designs'
  where category is null or category = '';
  update public.production_projects
  set category = 'website_designs'
  where category is null or category = '';
  alter table public.staging_projects alter column category set not null;
  alter table public.production_projects alter column category set not null;

  do $$
  begin
    if exists (
      select 1 from information_schema.columns
      where table_schema = 'public'
        and table_name = 'staging_projects'
        and column_name = 'detail_image_url'
    ) then
      update public.staging_projects
      set detail_image_urls = array[detail_image_url]
      where detail_image_url is not null
        and (detail_image_urls is null or cardinality(detail_image_urls) = 0);
      alter table public.staging_projects drop column detail_image_url;
    end if;

    if exists (
      select 1 from information_schema.columns
      where table_schema = 'public'
        and table_name = 'production_projects'
        and column_name = 'detail_image_url'
    ) then
      update public.production_projects
      set detail_image_urls = array[detail_image_url]
      where detail_image_url is not null
        and (detail_image_urls is null or cardinality(detail_image_urls) = 0);
      alter table public.production_projects drop column detail_image_url;
    end if;
  end $$;

  alter table public.staging_projects alter column detail_image_urls set not null;
  alter table public.production_projects alter column detail_image_urls set not null;

  -- Popup sheet. Re-running this file keeps existing rows; new columns start empty.
  alter table public.staging_projects add column if not exists subtitle text not null default '';
  alter table public.production_projects add column if not exists subtitle text not null default '';
  alter table public.staging_projects add column if not exists features jsonb not null default '[]'::jsonb;
  alter table public.production_projects add column if not exists features jsonb not null default '[]'::jsonb;
  alter table public.staging_projects add column if not exists why_it text not null default '';
  alter table public.production_projects add column if not exists why_it text not null default '';
  alter table public.staging_projects add column if not exists how_we_help text not null default '';
  alter table public.production_projects add column if not exists how_we_help text not null default '';
  alter table public.staging_projects add column if not exists cta_text text not null default '';
  alter table public.production_projects add column if not exists cta_text text not null default '';
  alter table public.staging_projects add column if not exists footer_text text not null default '';
  alter table public.production_projects add column if not exists footer_text text not null default '';

  -- Optional Chinese copy. Empty means the website shows the English field.
  alter table public.staging_projects add column if not exists name_zh text not null default '';
  alter table public.production_projects add column if not exists name_zh text not null default '';
  alter table public.staging_projects add column if not exists subtitle_zh text not null default '';
  alter table public.production_projects add column if not exists subtitle_zh text not null default '';
  alter table public.staging_projects add column if not exists why_it_zh text not null default '';
  alter table public.production_projects add column if not exists why_it_zh text not null default '';
  alter table public.staging_projects add column if not exists how_we_help_zh text not null default '';
  alter table public.production_projects add column if not exists how_we_help_zh text not null default '';
  alter table public.staging_projects add column if not exists cta_text_zh text not null default '';
  alter table public.production_projects add column if not exists cta_text_zh text not null default '';
  alter table public.staging_projects add column if not exists footer_text_zh text not null default '';
  alter table public.production_projects add column if not exists footer_text_zh text not null default '';

  -- Optional link to the project's own landing page. Kept so older rows still load.
  alter table public.staging_projects add column if not exists landing_url text not null default '';
  alter table public.production_projects add column if not exists landing_url text not null default '';
  alter table public.staging_projects drop column if exists landing_label;
  alter table public.production_projects drop column if exists landing_label;
  alter table public.staging_projects drop column if exists landing_label_zh;
  alter table public.production_projects drop column if exists landing_label_zh;

  -- Visit Site buttons. Each item is { label, labelZh, url }. Empty hides the row.
  alter table public.staging_projects add column if not exists site_links jsonb not null default '[]'::jsonb;
  alter table public.production_projects add column if not exists site_links jsonb not null default '[]'::jsonb;
  update public.staging_projects
  set site_links = jsonb_build_array(jsonb_build_object('label', 'Link', 'url', landing_url))
  where landing_url <> ''
    and site_links = '[]'::jsonb;
  update public.production_projects
  set site_links = jsonb_build_array(jsonb_build_object('label', 'Link', 'url', landing_url))
  where landing_url <> ''
    and site_links = '[]'::jsonb;

  -- Optional gold-button link. Empty sends the button to Telegram.
  alter table public.staging_projects add column if not exists button_url text not null default '';
  alter table public.production_projects add column if not exists button_url text not null default '';

  -- Which navbar item opens this project. Independent of the display name.
  alter table public.staging_projects add column if not exists menu_key text not null default '';
  alter table public.production_projects add column if not exists menu_key text not null default '';

  -- Line and icon shown for this project inside its category column.
  alter table public.staging_projects add column if not exists menu_desc text not null default '';
  alter table public.production_projects add column if not exists menu_desc text not null default '';
  alter table public.staging_projects add column if not exists menu_desc_zh text not null default '';
  alter table public.production_projects add column if not exists menu_desc_zh text not null default '';
  alter table public.staging_projects add column if not exists menu_icon text not null default '';
  alter table public.production_projects add column if not exists menu_icon text not null default '';

  -- Website card. On requires a main image or video; off hides the card.
  alter table public.staging_projects add column if not exists show_card boolean not null default true;
  alter table public.production_projects add column if not exists show_card boolean not null default true;

  -- Copy the old hardcoded menu copy onto projects already linked by menu_key.
  update public.staging_projects as project
  set
    menu_desc = copy.menu_desc,
    menu_desc_zh = copy.menu_desc_zh,
    menu_icon = copy.menu_icon
  from (
    values
      ('teleflies', 'Telegram marketing automation', '营销自动化', 'send'),
      ('seo', 'SEO audits and keyword insights', '网站分析与关键词洞察', 'search'),
      ('ai-video', 'Brand videos generated with AI', '运用 AI 技术制作品牌宣传视频', 'video'),
      ('ai-ip-video', 'Bring your characters and IP to life', '让您的品牌角色与原创 IP 生动呈现', 'character'),
      ('ai-drama', 'AI-produced short drama series', '运用 AI 技术制作系列短剧', 'drama'),
      ('ai-mv', 'Music videos powered by AI', '运用 AI 技术制作音乐视频', 'music'),
      ('movie-site', 'Streaming platform with ad monetization', '支持广告变现的在线影视播放平台', 'screen'),
      ('porn-site', 'Adult content platform with ad monetization', '支持广告变现的成人平台', 'adult')
  ) as copy(menu_key, menu_desc, menu_desc_zh, menu_icon)
  where project.menu_key = copy.menu_key
    and project.menu_desc = ''
    and project.menu_icon = '';

  update public.production_projects as project
  set
    menu_desc = copy.menu_desc,
    menu_desc_zh = copy.menu_desc_zh,
    menu_icon = copy.menu_icon
  from (
    values
      ('teleflies', 'Telegram marketing automation', '营销自动化', 'send'),
      ('seo', 'SEO audits and keyword insights', '网站分析与关键词洞察', 'search'),
      ('ai-video', 'Brand videos generated with AI', '运用 AI 技术制作品牌宣传视频', 'video'),
      ('ai-ip-video', 'Bring your characters and IP to life', '让您的品牌角色与原创 IP 生动呈现', 'character'),
      ('ai-drama', 'AI-produced short drama series', '运用 AI 技术制作系列短剧', 'drama'),
      ('ai-mv', 'Music videos powered by AI', '运用 AI 技术制作音乐视频', 'music'),
      ('movie-site', 'Streaming platform with ad monetization', '支持广告变现的在线影视播放平台', 'screen'),
      ('porn-site', 'Adult content platform with ad monetization', '支持广告变现的成人平台', 'adult')
  ) as copy(menu_key, menu_desc, menu_desc_zh, menu_icon)
  where project.menu_key = copy.menu_key
    and project.menu_desc = ''
    and project.menu_icon = '';

  create or replace function public.touch_project_updated_at()
  returns trigger
  language plpgsql
  as $$
  begin
    new.updated_at = now();
    return new;
  end;
  $$;

  drop trigger if exists staging_projects_set_updated_at on public.staging_projects;
  create trigger staging_projects_set_updated_at
    before update on public.staging_projects
    for each row
    execute function public.touch_project_updated_at();

  drop trigger if exists production_projects_set_updated_at on public.production_projects;
  create trigger production_projects_set_updated_at
    before update on public.production_projects
    for each row
    execute function public.touch_project_updated_at();

  create or replace function public.is_admin()
  returns boolean
  language sql
  stable
  as $$
    select case
      when coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin' then true
      when coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'user' then false
      else split_part(coalesce(auth.jwt() ->> 'email', ''), '@', 2) = 'internal.invalid'
    end;
  $$;

  revoke all on function public.is_admin() from public;
  grant execute on function public.is_admin() to anon, authenticated, service_role;

  alter table public.staging_projects enable row level security;
  alter table public.production_projects enable row level security;

  grant select on public.staging_projects to anon, authenticated;
  grant select on public.production_projects to anon, authenticated;

  grant insert, update on public.staging_projects to authenticated;
  grant insert, update on public.production_projects to authenticated;
  grant insert, delete on public.staging_projects to authenticated;
  grant insert, delete on public.production_projects to authenticated;

  drop policy if exists "anyone can read staging projects" on public.staging_projects;
  create policy "anyone can read staging projects"
    on public.staging_projects
    for select
    to anon, authenticated
    using (true);

  drop policy if exists "anyone can read production projects" on public.production_projects;
  create policy "anyone can read production projects"
    on public.production_projects
    for select
    to anon, authenticated
    using (true);

  drop policy if exists "authenticated can insert staging projects" on public.staging_projects;
  create policy "authenticated can insert staging projects"
    on public.staging_projects
    for insert
    to authenticated
    with check (public.is_admin());

  drop policy if exists "authenticated can insert production projects" on public.production_projects;
  create policy "authenticated can insert production projects"
    on public.production_projects
    for insert
    to authenticated
    with check (public.is_admin());

  drop policy if exists "authenticated can update staging projects" on public.staging_projects;
  create policy "authenticated can update staging projects"
    on public.staging_projects
    for update
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  drop policy if exists "authenticated can update production projects" on public.production_projects;
  create policy "authenticated can update production projects"
    on public.production_projects
    for update
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  drop policy if exists "authenticated can delete staging projects" on public.staging_projects;
  create policy "authenticated can delete staging projects"
    on public.staging_projects
    for delete
    to authenticated
    using (public.is_admin());

  drop policy if exists "authenticated can delete production projects" on public.production_projects;
  create policy "authenticated can delete production projects"
    on public.production_projects
    for delete
    to authenticated
    using (public.is_admin());

  insert into storage.buckets (id, name, public, file_size_limit)
  values ('project-images', 'project-images', true, 52428800)
  on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit;

  drop policy if exists "anyone can read project images" on storage.objects;
  create policy "anyone can read project images"
    on storage.objects
    for select
    to anon, authenticated
    using (bucket_id = 'project-images');

  drop policy if exists "authenticated can upload project images" on storage.objects;
  create policy "authenticated can upload project images"
    on storage.objects
    for insert
    to authenticated
    with check (bucket_id = 'project-images' and public.is_admin());

  drop policy if exists "authenticated can delete project images" on storage.objects;
  create policy "authenticated can delete project images"
    on storage.objects
    for delete
    to authenticated
    using (bucket_id = 'project-images' and public.is_admin());

  -- ---------------------------------------------------------------------------
  -- Contact form submissions
  -- Visitors may insert only. They cannot read, update, or delete rows.
  -- Admin accounts may select rows.
  -- ---------------------------------------------------------------------------

  create table if not exists public.staging_inquiries (
    id uuid primary key default gen_random_uuid(),
    created_at timestamptz not null default now(),
    source text not null check (source in ('web', 'mobile')),
    services text[] not null default '{}',
    budget text,
    project_cycle text,
    full_name text not null,
    contact text,
    looking_to_build text,
    project_details text,
    telegram text,
    service text,
    brand_name text,
    region text
  );

  create table if not exists public.production_inquiries (
    id uuid primary key default gen_random_uuid(),
    created_at timestamptz not null default now(),
    source text not null check (source in ('web', 'mobile')),
    services text[] not null default '{}',
    budget text,
    project_cycle text,
    full_name text not null,
    contact text,
    looking_to_build text,
    project_details text,
    telegram text,
    service text,
    brand_name text,
    region text
  );

  -- Existing databases keep their rows. These statements add the desktop fields
  -- and let new web rows leave the old contact columns empty.
  alter table public.staging_inquiries add column if not exists telegram text;
  alter table public.staging_inquiries add column if not exists service text;
  alter table public.staging_inquiries add column if not exists brand_name text;
  alter table public.staging_inquiries add column if not exists region text;
  alter table public.staging_inquiries alter column contact drop not null;
  alter table public.staging_inquiries alter column looking_to_build drop not null;

  alter table public.production_inquiries add column if not exists telegram text;
  alter table public.production_inquiries add column if not exists service text;
  alter table public.production_inquiries add column if not exists brand_name text;
  alter table public.production_inquiries add column if not exists region text;
  alter table public.production_inquiries alter column contact drop not null;
  alter table public.production_inquiries alter column looking_to_build drop not null;

  alter table public.staging_inquiries enable row level security;
  alter table public.production_inquiries enable row level security;

  grant insert on public.staging_inquiries to anon, authenticated;
  grant insert on public.production_inquiries to anon, authenticated;

  drop policy if exists "public can insert staging inquiries" on public.staging_inquiries;
  create policy "public can insert staging inquiries"
    on public.staging_inquiries
    for insert
    to anon, authenticated
    with check (source in ('web', 'mobile'));

  drop policy if exists "public can insert production inquiries" on public.production_inquiries;
  create policy "public can insert production inquiries"
    on public.production_inquiries
    for insert
    to anon, authenticated
    with check (source in ('web', 'mobile'));

  grant select on public.staging_inquiries to authenticated;
  grant select on public.production_inquiries to authenticated;

  drop policy if exists "authenticated can read staging inquiries" on public.staging_inquiries;
  create policy "authenticated can read staging inquiries"
    on public.staging_inquiries
    for select
    to authenticated
    using (public.is_admin());

  drop policy if exists "authenticated can read production inquiries" on public.production_inquiries;
  create policy "authenticated can read production inquiries"
    on public.production_inquiries
    for select
    to authenticated
    using (public.is_admin());

  -- ---------------------------------------------------------------------------
  -- Contact icons (WhatsApp, Telegram, Facebook, Instagram)
  -- Visitors may read the row. Admin accounts may update it.
  -- ---------------------------------------------------------------------------

  create table if not exists public.staging_contact_links (
    id int primary key default 1 check (id = 1),
    whatsapp text not null default '',
    telegram text not null default '',
    facebook text not null default '',
    instagram text not null default '',
    updated_at timestamptz not null default now()
  );

  create table if not exists public.production_contact_links (
    id int primary key default 1 check (id = 1),
    whatsapp text not null default '',
    telegram text not null default '',
    facebook text not null default '',
    instagram text not null default '',
    updated_at timestamptz not null default now()
  );

  insert into public.staging_contact_links (id, whatsapp, telegram, facebook, instagram)
  values (
    1,
    'https://wa.me/601112172475',
    'https://t.me/visioncraftofficial',
    'https://www.facebook.com/profile.php?id=61595156267766',
    'https://www.instagram.com/visioncraftt.cn/'
  )
  on conflict (id) do nothing;

  insert into public.production_contact_links (id, whatsapp, telegram, facebook, instagram)
  values (
    1,
    'https://wa.me/601112172475',
    'https://t.me/visioncraftofficial',
    'https://www.facebook.com/profile.php?id=61595156267766',
    'https://www.instagram.com/visioncraftt.cn/'
  )
  on conflict (id) do nothing;

  alter table public.staging_contact_links enable row level security;
  alter table public.production_contact_links enable row level security;

  grant select on public.staging_contact_links to anon, authenticated;
  grant select on public.production_contact_links to anon, authenticated;
  grant insert, update on public.staging_contact_links to authenticated;
  grant insert, update on public.production_contact_links to authenticated;

  drop policy if exists "anyone can read staging contact links" on public.staging_contact_links;
  create policy "anyone can read staging contact links"
    on public.staging_contact_links
    for select
    to anon, authenticated
    using (true);

  drop policy if exists "anyone can read production contact links" on public.production_contact_links;
  create policy "anyone can read production contact links"
    on public.production_contact_links
    for select
    to anon, authenticated
    using (true);

  drop policy if exists "authenticated can insert staging contact links" on public.staging_contact_links;
  create policy "authenticated can insert staging contact links"
    on public.staging_contact_links
    for insert
    to authenticated
    with check (public.is_admin());

  drop policy if exists "authenticated can insert production contact links" on public.production_contact_links;
  create policy "authenticated can insert production contact links"
    on public.production_contact_links
    for insert
    to authenticated
    with check (public.is_admin());

  drop policy if exists "authenticated can update staging contact links" on public.staging_contact_links;
  create policy "authenticated can update staging contact links"
    on public.staging_contact_links
    for update
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  drop policy if exists "authenticated can update production contact links" on public.production_contact_links;
  create policy "authenticated can update production contact links"
    on public.production_contact_links
    for update
    to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  -- ---------------------------------------------------------------------------
  -- Mock test
  -- Signed-in accounts may read questions. Admin accounts may add or delete them.
  -- A user may submit again and again. Each submit is a new attempt, and old
  -- answers stay as they were. Admin accounts may read every answer.
  -- ---------------------------------------------------------------------------

  create table if not exists public.staging_test_questions (
    id uuid primary key default gen_random_uuid(),
    prompt text not null check (length(prompt) between 1 and 2000),
    sort_order int not null default 0,
    created_at timestamptz not null default now()
  );

  create table if not exists public.production_test_questions (
    id uuid primary key default gen_random_uuid(),
    prompt text not null check (length(prompt) between 1 and 2000),
    sort_order int not null default 0,
    created_at timestamptz not null default now()
  );

  create table if not exists public.staging_test_answers (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users (id) on delete cascade,
    question_id uuid not null references public.staging_test_questions (id) on delete cascade,
    attempt_id uuid not null,
    answer text not null check (length(answer) between 1 and 5000),
    submitted_at timestamptz not null default now(),
    constraint staging_test_answers_attempt_question_key unique (attempt_id, question_id)
  );

  create table if not exists public.production_test_answers (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users (id) on delete cascade,
    question_id uuid not null references public.production_test_questions (id) on delete cascade,
    attempt_id uuid not null,
    answer text not null check (length(answer) between 1 and 5000),
    submitted_at timestamptz not null default now(),
    constraint production_test_answers_attempt_question_key unique (attempt_id, question_id)
  );

  -- Existing databases were created with one answer per user per question.
  -- Give those rows one attempt id, then allow later submits to insert more.
  do $$
  declare
    answers text;
  begin
    foreach answers in array array['staging_test_answers', 'production_test_answers']
    loop
      execute format('alter table public.%I add column if not exists attempt_id uuid', answers);
      execute format(
        'update public.%I as answer
         set attempt_id = grouped.attempt_id
         from (
           select user_id, gen_random_uuid() as attempt_id
           from public.%I
           where attempt_id is null
           group by user_id
         ) as grouped
         where answer.user_id = grouped.user_id
           and answer.attempt_id is null',
        answers,
        answers
      );
      execute format('alter table public.%I alter column attempt_id set not null', answers);
      execute format(
        'alter table public.%I drop constraint if exists %I',
        answers,
        answers || '_user_id_question_id_key'
      );
      if not exists (
        select 1 from pg_constraint where conname = answers || '_attempt_question_key'
      ) then
        execute format(
          'alter table public.%I add constraint %I unique (attempt_id, question_id)',
          answers,
          answers || '_attempt_question_key'
        );
      end if;
    end loop;
  end $$;

  alter table public.staging_test_questions enable row level security;
  alter table public.production_test_questions enable row level security;
  alter table public.staging_test_answers enable row level security;
  alter table public.production_test_answers enable row level security;

  grant select, insert, delete on public.staging_test_questions to authenticated;
  grant select, insert, delete on public.production_test_questions to authenticated;
  grant select, insert on public.staging_test_answers to authenticated;
  grant select, insert on public.production_test_answers to authenticated;

  drop policy if exists "authenticated can read staging test questions" on public.staging_test_questions;
  create policy "authenticated can read staging test questions"
    on public.staging_test_questions
    for select
    to authenticated
    using (true);

  drop policy if exists "authenticated can read production test questions" on public.production_test_questions;
  create policy "authenticated can read production test questions"
    on public.production_test_questions
    for select
    to authenticated
    using (true);

  drop policy if exists "admin can insert staging test questions" on public.staging_test_questions;
  create policy "admin can insert staging test questions"
    on public.staging_test_questions
    for insert
    to authenticated
    with check (public.is_admin());

  drop policy if exists "admin can insert production test questions" on public.production_test_questions;
  create policy "admin can insert production test questions"
    on public.production_test_questions
    for insert
    to authenticated
    with check (public.is_admin());

  drop policy if exists "admin can delete staging test questions" on public.staging_test_questions;
  create policy "admin can delete staging test questions"
    on public.staging_test_questions
    for delete
    to authenticated
    using (public.is_admin());

  drop policy if exists "admin can delete production test questions" on public.production_test_questions;
  create policy "admin can delete production test questions"
    on public.production_test_questions
    for delete
    to authenticated
    using (public.is_admin());

  drop policy if exists "users can insert own staging test answers" on public.staging_test_answers;
  create policy "users can insert own staging test answers"
    on public.staging_test_answers
    for insert
    to authenticated
    with check (user_id = auth.uid() and not public.is_admin());

  drop policy if exists "users can insert own production test answers" on public.production_test_answers;
  create policy "users can insert own production test answers"
    on public.production_test_answers
    for insert
    to authenticated
    with check (user_id = auth.uid() and not public.is_admin());

  drop policy if exists "users read own staging test answers, admin reads all" on public.staging_test_answers;
  create policy "users read own staging test answers, admin reads all"
    on public.staging_test_answers
    for select
    to authenticated
    using (user_id = auth.uid() or public.is_admin());

  drop policy if exists "users read own production test answers, admin reads all" on public.production_test_answers;
  create policy "users read own production test answers, admin reads all"
    on public.production_test_answers
    for select
    to authenticated
    using (user_id = auth.uid() or public.is_admin());

  -- New accounts: staff emails become admin, everyone else becomes user.
  -- Existing staff emails are marked admin. An explicit role is left as-is on insert.
  create or replace function public.assign_account_role()
  returns trigger
  language plpgsql
  security definer
  set search_path = public
  as $$
  begin
    if coalesce(new.raw_app_meta_data ->> 'role', '') in ('admin', 'user') then
      return new;
    end if;

    if split_part(coalesce(new.email, ''), '@', 2) = 'internal.invalid' then
      new.raw_app_meta_data :=
        coalesce(new.raw_app_meta_data, '{}'::jsonb) || jsonb_build_object('role', 'admin');
    else
      new.raw_app_meta_data :=
        coalesce(new.raw_app_meta_data, '{}'::jsonb) || jsonb_build_object('role', 'user');
    end if;

    return new;
  end;
  $$;

  drop trigger if exists assign_account_role on auth.users;
  create trigger assign_account_role
    before insert on auth.users
    for each row
    execute function public.assign_account_role();

  update auth.users
  set raw_app_meta_data =
    coalesce(raw_app_meta_data, '{}'::jsonb) || jsonb_build_object('role', 'admin')
  where split_part(coalesce(email, ''), '@', 2) = 'internal.invalid'
    and coalesce(raw_app_meta_data ->> 'role', '') is distinct from 'admin';
