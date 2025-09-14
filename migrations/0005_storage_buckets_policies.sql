-- Create a public storage bucket for downloads (id/name: 'downloads')
insert into storage.buckets (id, name, public)
values ('downloads', 'downloads', true)
on conflict (id) do nothing;

-- Storage policies for the 'downloads' bucket
-- Allow public read of objects in the 'downloads' bucket
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='Public read downloads bucket'
  ) THEN
    CREATE POLICY "Public read downloads bucket"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'downloads');
  END IF;

  -- Allow authenticated users to write/update/delete in the 'downloads' bucket
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='Authenticated write downloads bucket'
  ) THEN
    CREATE POLICY "Authenticated write downloads bucket"
    ON storage.objects FOR INSERT TO authenticated
    WITH CHECK (bucket_id = 'downloads');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='Authenticated update downloads bucket'
  ) THEN
    CREATE POLICY "Authenticated update downloads bucket"
    ON storage.objects FOR UPDATE TO authenticated
    USING (bucket_id = 'downloads');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='Authenticated delete downloads bucket'
  ) THEN
    CREATE POLICY "Authenticated delete downloads bucket"
    ON storage.objects FOR DELETE TO authenticated
    USING (bucket_id = 'downloads');
  END IF;
END $$;
