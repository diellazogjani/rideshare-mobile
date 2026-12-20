

CREATE TABLE IF NOT EXISTS public.njoftimet (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
    kerkesa_id TEXT NOT NULL
        REFERENCES public.kerkesat(id) ON DELETE CASCADE,
    udhetar_id TEXT NOT NULL
        REFERENCES public.profilet(github_id) ON DELETE CASCADE,
    lloji TEXT NOT NULL,
    mesazhi TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    read_at TIMESTAMPTZ DEFAULT NULL,

    UNIQUE (kerkesa_id, lloji)
);


-- Pranimi i kerkeses dhe krijimi i njoftimit

CREATE OR REPLACE FUNCTION public.prano_kerkesen(
    p_kerkesa_id TEXT,
    p_shofer_id TEXT
)
RETURNS TABLE(
    rezultati TEXT,
    udhetim_id TEXT,
    vende INTEGER,
    status TEXT
)
LANGUAGE plpgsql
AS $function$

DECLARE
    v_udhetim_id TEXT;
    v_udhetar_id TEXT;
    v_status TEXT;
    v_vende INTEGER;

BEGIN

    SELECT k.udhetim_id, k.udhetar_id, k.status, u.vende
    INTO v_udhetim_id, v_udhetar_id, v_status, v_vende
    FROM public.kerkesat k
    JOIN public.udhetimet u ON u.id = k.udhetim_id
    WHERE k.id = p_kerkesa_id
      AND u.shofer_id = p_shofer_id
    FOR UPDATE OF k, u;

    IF NOT FOUND THEN
        RETURN QUERY
        SELECT 'ndaluar'::TEXT, NULL::TEXT,
               NULL::INTEGER, NULL::TEXT;
        RETURN;
    END IF;

    -- Kontrollimi nese kerkesa eshte pranuar me heret

    IF v_status = 'e_pranuar' THEN
        RETURN QUERY
        SELECT 'veq_pranuar'::TEXT, v_udhetim_id,
               v_vende, v_status;
        RETURN;
    END IF;

    IF v_status <> 'ne_pritje' THEN
        RETURN QUERY
        SELECT 'ndaluar'::TEXT, v_udhetim_id,
               v_vende, v_status;
        RETURN;
    END IF;

    -- Kontrollimi i vendeve te lira

    IF v_vende <= 0 THEN
        RETURN QUERY
        SELECT 'pa_vende'::TEXT, v_udhetim_id,
               v_vende, v_status;
        RETURN;
    END IF;

    -- Zvogelimi i vendeve te lira

    UPDATE public.udhetimet AS u
    SET vende = u.vende - 1
    WHERE u.id = v_udhetim_id;

    -- Pranimi i kerkeses

    UPDATE public.kerkesat AS k
    SET status = 'e_pranuar',
        perditesuar_me = NOW()
    WHERE k.id = p_kerkesa_id;

    -- Krijimi i njoftimit per udhetarin

    INSERT INTO public.njoftimet (
        kerkesa_id,
        udhetar_id,
        lloji,
        mesazhi
    )
    VALUES (
        p_kerkesa_id,
        v_udhetar_id,
        'e_pranuar',
        'Shoferi e pranoi kerkesen tende!'
    )
    ON CONFLICT (kerkesa_id, lloji) DO NOTHING;

    RETURN QUERY
    SELECT 'pranuar'::TEXT, v_udhetim_id,
           v_vende - 1, 'e_pranuar'::TEXT;

END;

$function$;