-- RLS Policies for downloads table

-- Allow anyone to read downloads
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='downloads' AND policyname='Allow read downloads to all'
  ) THEN
    CREATE POLICY "Allow read downloads to all"
    ON public.downloads
    FOR SELECT
    USING (true);
  END IF;

  -- Allow authenticated users to insert
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='downloads' AND policyname='Allow insert for authenticated'
  ) THEN
    CREATE POLICY "Allow insert for authenticated"
    ON public.downloads
    FOR INSERT TO authenticated
    WITH CHECK (auth.uid() IS NOT NULL);
  END IF;

  -- Allow owners to update their rows
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='downloads' AND policyname='Allow update by owner'
  ) THEN
    CREATE POLICY "Allow update by owner"
    ON public.downloads
    FOR UPDATE TO authenticated
    USING (auth.uid() = created_by)
    WITH CHECK (auth.uid() = created_by);
  END IF;

  -- Allow owners to delete their rows
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='downloads' AND policyname='Allow delete by owner'
  ) THEN
    CREATE POLICY "Allow delete by owner"
    ON public.downloads
    FOR DELETE TO authenticated
    USING (auth.uid() = created_by);
  END IF;
END $$;
