import { lexoNjoftimin } from "@/lib/njoftimet";

type Props = {
    params: Promise<{ id: string }>;
};

export async function POST(_request: Request, { params }: Props) {
    try {
        const { id } = await params;

        const rezultati = await lexoNjoftimin(id);

        if (!rezultati.ok) {
            const statuset: Record<string, number> = {
                hyr: 401,
                fushe: 400,
                ndaluar: 403
            };

            return Response.json(rezultati, {
                status: statuset[rezultati.code ?? ""] ?? 400
            });
        }

        return Response.json(rezultati);

    } catch (error) {
        console.error(error);

        return Response.json(
            { ok: false, code: "databaza" },
            { status: 500 }
        );
    }
}