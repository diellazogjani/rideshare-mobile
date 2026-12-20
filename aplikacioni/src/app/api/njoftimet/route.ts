import { merrNjoftimet } from "@/lib/njoftimet";

export const dynamic = "force-dynamic";

export async function GET() {
    try {
        const rezultati = await merrNjoftimet();

        return Response.json(rezultati, {
            status: rezultati.ok ? 200 : 401,
            headers: {
                "Cache-Control": "no-store"
            }
        });

    } catch (error) {
        console.error(error);

        return Response.json(
            { ok: false, code: "databaza" },
            { status: 500 }
        );
    }
}