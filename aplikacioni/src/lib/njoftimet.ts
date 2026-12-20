import "server-only";

import { getSql } from "@/lib/db";
import { profiliIm } from "@/lib/lejet";

// Leximi i njoftimeve personale
export async function merrNjoftimet() {
    const profili = await profiliIm();

    if (!profili) {
        return { ok: false, code: "hyr" };
    }

    const sql = getSql();

    const njoftimet = await sql`
        SELECT id, kerkesa_id, lloji, mesazhi,
               created_at, read_at
        FROM public.njoftimet
        WHERE udhetar_id = ${profili.id}
        ORDER BY created_at DESC, id DESC
    `;

    const palexuar = njoftimet.filter(
        (n) => n.read_at === null
    ).length;

    return {
        ok: true,
        njoftimet,
        palexuar
    };
}

// Shenimi i njoftimit si i lexuar
export async function lexoNjoftimin(id: string) {
    const profili = await profiliIm();

    if (!profili) {
        return { ok: false, code: "hyr" };
    }

    if (!/^[A-Za-z0-9_-]{1,80}$/.test(id)) {
        return { ok: false, code: "fushe" };
    }

    const sql = getSql();

    const rezultati = await sql`
        UPDATE public.njoftimet AS n
        SET read_at = COALESCE(n.read_at, NOW())
        FROM public.kerkesat AS k
        JOIN public.udhetimet AS u
            ON u.id = k.udhetim_id
        WHERE n.id = ${id}
          AND n.udhetar_id = ${profili.id}
          AND k.id = n.kerkesa_id
          AND k.udhetar_id = ${profili.id}
        RETURNING n.id, n.kerkesa_id, n.read_at,
                  k.status, u.id AS udhetim_id,
                  u.nisja, u.destinacioni,
                  u.ora, u.vendtakimi, u.vende
    `;

    if (rezultati.length === 0) {
        return { ok: false, code: "ndaluar" };
    }

    return {
        ok: true,
        njoftimi: rezultati[0]
    };
}