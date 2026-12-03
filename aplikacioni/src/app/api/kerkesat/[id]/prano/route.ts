
import { getSql } from "@/lib/db";
import { profiliIm } from "@/lib/lejet";

type Props = {
  params: Promise<{ id: string }>;
};

export async function POST(_request: Request, { params }: Props) {
  try {
    const profili = await profiliIm();

    if (!profili) {
      return Response.json(
        { ok: false, code: "hyr" },
        { status: 401 }
      );
    }

    if (profili.roli !== "shofer") {
      return Response.json(
        { ok: false, code: "ndaluar" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!/^[A-Za-z0-9_-]{1,80}$/.test(id)) {
      return Response.json(
        { ok: false, code: "fushe" },
        { status: 400 }
      );
    }

    const sql = getSql();

    const rezultatet = await sql`
      SELECT *
      FROM public.prano_kerkesen(
        ${id},
        ${profili.id}
      )
    `;

    const rezultati = rezultatet[0] as {
      rezultati: string;
      udhetim_id: string | null;
      vende: number | null;
      status: string | null;
    } | undefined;

    if (!rezultati) {
      return Response.json(
        { ok: false, code: "databaza" },
        { status: 500 }
      );
    }

    if (
      rezultati.rezultati === "pranuar" ||
      rezultati.rezultati === "veq_pranuar"
    ) {
      return Response.json({
        ok: true,
        ...rezultati
      });
    }

    const statuset: Record<string, number> = {
      ndaluar: 403,
      pa_vende: 409
    };

    return Response.json(
      { ok: false, ...rezultati },
      { status: statuset[rezultati.rezultati] ?? 400 }
    );
  }    catch (error) {
    console.error("Gabim gjate pranimit te kerkeses:", error);

    return Response.json(
      { ok: false, code: "databaza" },
      { status: 500 }
    );
  }
}
