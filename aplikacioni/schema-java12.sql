-- Java 12: Mbrojtja nga vendet negative

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conrelid = 'public.udhetimet'::regclass
        AND conname = 'udhetimet_vende_check'
    ) THEN
        ALTER TABLE public.udhetimet
        ADD CONSTRAINT udhetimet_vende_check
        CHECK (vende >= 0);
    END IF;
END;
$$;