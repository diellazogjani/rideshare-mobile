
import { getSql } from "@/lib/db";
import { profiliIm } from "@/lib/lejet";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: Props) {
  try {
    const profili = await profiliIm();

    if (!profili) {
      return Response.json(
        { error: "hyr" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const sql = getSql();

    const udhetimet = await sql`
      SELECT id, nisja, destinacioni, ora, vendtakimi, vende, shofer_id
      FROM udhetimet
      WHERE id = ${id}
    `;

    if (udhetimet.length === 0) {
      return Response.json(
        { error: "nuk_gjendet" },
        { status: 404 }
      );
    }

    const udhetimi = udhetimet[0] as {
      id: string;
      nisja: string;
      destinacioni: string;
      ora: string;
      vendtakimi: string;
      vende: number;
      shofer_id: string | null;
    };

    if (profili.roli === "shofer") {
      if (udhetimi.shofer_id !== profili.id) {
        return Response.json(
          { error: "ndaluar" },
          { status: 403 }
        );
      }

      const kerkesat = await sql`
        SELECT id, udhetar_id, status, krijuar_me
        FROM kerkesat
        WHERE udhetim_id = ${id}
        ORDER BY krijuar_me
      `;

      return Response.json(
        { udhetimi, kerkesat, roli: "shofer" },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    if (profili.roli === "udhetar") {
      const kerkesat = await sql`
        SELECT id, status, krijuar_me
        FROM kerkesat
        WHERE udhetim_id = ${id}
          AND udhetar_id = ${profili.id}
      `;

      return Response.json(
        {
          udhetimi: {
            id: udhetimi.id,
            nisja: udhetimi.nisja,
            destinacioni: udhetimi.destinacioni,
            ora: udhetimi.ora,
            vendtakimi: udhetimi.vendtakimi,
            vende: udhetimi.vende
          },
          kerkesa: kerkesat[0] ?? null,
          roli: "udhetar"
        },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    return Response.json(
      { error: "ndaluar" },
      { status: 403 }
    );
  } catch {
    return Response.json(
      { error: "databaza" },
      { status: 500 }
    );
  }
}
