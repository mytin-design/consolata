-- RLS policies for page_sections
alter table public.page_sections enable row level security;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='page_sections' AND policyname='Public read page sections'
  ) THEN
    CREATE POLICY "Public read page sections"
    ON public.page_sections FOR SELECT
    USING (is_active = true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='page_sections' AND policyname='Authenticated insert page sections'
  ) THEN
    CREATE POLICY "Authenticated insert page sections"
    ON public.page_sections FOR INSERT TO authenticated
    WITH CHECK (auth.uid() IS NOT NULL);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='page_sections' AND policyname='Authenticated update own page sections'
  ) THEN
    CREATE POLICY "Authenticated update own page sections"
    ON public.page_sections FOR UPDATE TO authenticated
    USING (auth.uid() = created_by)
    WITH CHECK (auth.uid() = created_by);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='page_sections' AND policyname='Authenticated delete own page sections'
  ) THEN
    CREATE POLICY "Authenticated delete own page sections"
    ON public.page_sections FOR DELETE TO authenticated
    USING (auth.uid() = created_by);
  END IF;
END $$;
