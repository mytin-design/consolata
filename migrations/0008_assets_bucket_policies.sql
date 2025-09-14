-- Public 'assets' bucket for CMS page section media
insert into storage.buckets (id, name, public)
values ('assets', 'assets', true)
on conflict (id) do nothing;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='Public read assets bucket'
  ) THEN
    CREATE POLICY "Public read assets bucket"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'assets');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='Authenticated write assets bucket'
  ) THEN
    CREATE POLICY "Authenticated write assets bucket"
    ON storage.objects FOR INSERT TO authenticated
    WITH CHECK (bucket_id = 'assets');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='Authenticated update assets bucket'
  ) THEN
    CREATE POLICY "Authenticated update assets bucket"
    ON storage.objects FOR UPDATE TO authenticated
    USING (bucket_id = 'assets');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='Authenticated delete assets bucket'
  ) THEN
    CREATE POLICY "Authenticated delete assets bucket"
    ON storage.objects FOR DELETE TO authenticated
    USING (bucket_id = 'assets');
  END IF;
END $$;
