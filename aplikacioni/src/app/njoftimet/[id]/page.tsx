"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

type Detajet = {
    kerkesa_id: string;
    status: string;
    udhetim_id: string;
    nisja: string;
    destinacioni: string;
    ora: string;
    vendtakimi: string;
    vende: number;
};

export default function DetajetNjoftimit({
    params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);

    const [detajet, setDetajet] = useState<Detajet | null>(null);
    const [gabimi, setGabimi] = useState("");
    const [prova, setProva] = useState(0);

    useEffect(() => {
        let aktiv = true;

        async function hapKerkesen() {
            setGabimi("");

            try {
                const response = await fetch(
                    `/api/njoftimet/${encodeURIComponent(id)}/lexo`,
                    { method: "POST" }
                );

                const data = await response.json();

                if (!response.ok || !data.ok) {
                    throw new Error("Kerkesa nuk u hap.");
                }

                if (aktiv) {
                    setDetajet(data.njoftimi);
                }

            } catch {
                if (aktiv) {
                    setGabimi(
                        "Kerkesa nuk u hap. Provo perseri."
                    );
                }
            }
        }

        void hapKerkesen();

        return () => {
            aktiv = false;
        };
    }, [id, prova]);

    return (
        <main className="mx-auto w-full max-w-lg p-6">

            <h1 className="mb-4 text-2xl font-bold">
                Detajet e kerkeses
            </h1>

            {gabimi ? (
                <div>
                    <p role="alert">{gabimi}</p>

                    <button
                        onClick={() => setProva(p => p + 1)}
                    >
                        Provo perseri
                    </button>
                </div>
            ) : !detajet ? (
                <p>Kerkohet informacioni...</p>
            ) : (
                <div className="space-y-3 rounded-xl border p-4">

                    <p>
                        Kerkesa: {detajet.kerkesa_id}
                    </p>

                    <p>
                        Statusi:{" "}
                        <strong>
                            {detajet.status === "e_pranuar"
                                ? "E pranuar"
                                : detajet.status}
                        </strong>
                    </p>

                    <p>Nisja: {detajet.nisja}</p>

                    <p>
                        Destinacioni: {detajet.destinacioni}
                    </p>

                    <p>Ora: {detajet.ora}</p>

                    <p>Vendtakimi: {detajet.vendtakimi}</p>

                    <p>Vende te lira: {detajet.vende}</p>

                    <Link href={`/udhetimi/${detajet.udhetim_id}`}>
                        Shiko udhetimin
                    </Link>

                </div>
            )}

            <div className="mt-5">
                <Link href="/">Kthehu te lista</Link>
            </div>

        </main>
    );
}