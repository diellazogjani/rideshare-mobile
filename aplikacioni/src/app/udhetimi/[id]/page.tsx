import Link from "next/link";
import { gjejUdhetimin } from "../../../lib/udhetimet";
import Vendtakimi from "../../../components/Vendtakimi";
import GjendjaUdhetimit from "@/components/GjendjaUdhetimit";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

export const dynamic = "force-dynamic";

export default async function DetajetUdhetimit({ params }: Props) {
    const { id } = await params;
    const udhetimi = await gjejUdhetimin(id);

    if (!udhetimi) {
        return (
            <main>
                <Link href="/">Kthehu te lista</Link>
                <h1>Udhetimi nuk u gjet</h1>
            </main>
        );
    }

    return (
        <main>
            <Link href="/">Kthehu te lista</Link>

            <h1>Detajet e udhetimit</h1>

            <h2>
                {udhetimi.nisja} - {udhetimi.destinacioni}
            </h2>

            <p>Ora: {udhetimi.ora}</p>
            <p>Vendtakimi i shoferit: {udhetimi.vendtakimi}</p>

            <GjendjaUdhetimit udhetimId={udhetimi.id} />

            <Vendtakimi />
        </main>
    );
}