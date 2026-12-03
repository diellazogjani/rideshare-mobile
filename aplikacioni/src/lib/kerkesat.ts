
import "server-only";

import { getSql } from "@/lib/db";
import { profiliIm } from "@/lib/lejet";

export async function dergoKerkesen(udhetimId: string) {
  const profili = await profiliIm();

  if (!profili) {
    return { ok: false, code: "hyr" };
  }

  if (profili.roli !== "udhetar") {
    return { ok: false, code: "jo_udhetar" };
  }

  if (!/^[A-Za-z0-9_-]{1,80}$/.test(udhetimId)) {
    return { ok: false, code: "fushe" };
  }

  const sql = getSql();

  const udhetimet = await sql`
    SELECT id, shofer_id, vende
    FROM udhetimet
    WHERE id = ${udhetimId}
  `;

  if (udhetimet.length === 0) {
    return { ok: false, code: "nuk_gjendet" };
  }

  const udhetimi = udhetimet[0] as {
    id: string;
    shofer_id: string | null;
    vende: number;
  };

  if (udhetimi.shofer_id === profili.id) {
    return { ok: false, code: "udhetimi_yne" };
  }

  if (udhetimi.vende <= 0) {
    return { ok: false, code: "pa_vende" };
  }

  const krijuar = await sql`
    INSERT INTO kerkesat (udhetim_id, udhetar_id)
    SELECT id, ${profili.id}
    FROM udhetimet
    WHERE id = ${udhetimId}
      AND vende > 0
      AND (shofer_id IS NULL OR shofer_id <> ${profili.id})
    ON CONFLICT (udhetim_id, udhetar_id) DO NOTHING
    RETURNING id, status
  `;

  if (krijuar.length > 0) {
    return {
      ok: true,
      code: "krijuar",
      kerkesa: krijuar[0]
    };
  }

  const ekzistuese = await sql`
    SELECT id, status
    FROM kerkesat
    WHERE udhetim_id = ${udhetimId}
      AND udhetar_id = ${profili.id}
  `;

  if (ekzistuese.length > 0) {
    return {
      ok: true,
      code: "ekziston",
      kerkesa: ekzistuese[0]
    };
  }

  return { ok: false, code: "pa_vende" };
}
