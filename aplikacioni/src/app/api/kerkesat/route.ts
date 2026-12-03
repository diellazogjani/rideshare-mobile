
import { dergoKerkesen } from "@/lib/kerkesat";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const udhetimId = String(body.udhetimId ?? "");

    const rezultati = await dergoKerkesen(udhetimId);

    if (rezultati.ok) {
      return Response.json(rezultati);
    }

    const statuset: Record<string, number> = {
      hyr: 401,
      jo_udhetar: 403,
      fushe: 400,
      nuk_gjendet: 404,
      udhetimi_yne: 403,
      pa_vende: 409
    };

    return Response.json(rezultati, {
      status: statuset[rezultati.code] ?? 400
    });
  } catch {
    return Response.json(
      { ok: false, code: "databaza" },
      { status: 500 }
    );
  }
}
