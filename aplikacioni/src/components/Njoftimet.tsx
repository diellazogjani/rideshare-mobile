"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Njoftimi = {
    id: string;
    kerkesa_id: string;
    lloji: string;
    mesazhi: string;
    created_at: string;
    read_at: string | null;
};

export default function Njoftimet() {
    const [njoftimet, setNjoftimet] = useState<Njoftimi[]>([]);
    const [palexuar, setPalexuar] = useState(0);
    const [hapur, setHapur] = useState(false);
    const [aktiv, setAktiv] = useState(false);
    const [toast, setToast] = useState("");
    const [gabimi, setGabimi] = useState("");

    const idTeNjohura = useRef(new Set<string>());
    const leximiFillestar = useRef(true);
    const neLexim = useRef(false);

    const lexoNjoftimet = useCallback(async () => {
        if (neLexim.current) return;

        neLexim.current = true;

        try {
            const response = await fetch("/api/njoftimet", {
                cache: "no-store"
            });

            if (response.status === 401) {
                setAktiv(false);
                setNjoftimet([]);
                setPalexuar(0);
                setToast("");
                setHapur(false);
                idTeNjohura.current.clear();
                leximiFillestar.current = true;
                return;
            }

            if (!response.ok) {
                throw new Error("Gabim ne server");
            }

            const data = await response.json();
            const lista: Njoftimi[] = data.njoftimet;

            const teReja = lista.filter(
                (n) => !idTeNjohura.current.has(n.id)
                    && !n.read_at
            );

            if (!leximiFillestar.current && teReja.length > 0) {
                setToast(
                    teReja.length === 1
                        ? teReja[0].mesazhi
                        : `Ke ${teReja.length} njoftime te reja!`
                );
            }

            lista.forEach((n) => {
                idTeNjohura.current.add(n.id);
            });

            leximiFillestar.current = false;

            setNjoftimet(lista);
            setPalexuar(data.palexuar);
            setAktiv(true);
            setGabimi("");

        } catch {
            setGabimi("Po rilidhemi...");
        } finally {
            neLexim.current = false;
        }
    }, []);

    useEffect(() => {
        void lexoNjoftimet();

        const timer = window.setInterval(() => {
            void lexoNjoftimet();
        }, 5000);

        const online = () => {
            void lexoNjoftimet();
        };

        window.addEventListener("online", online);

        return () => {
            window.clearInterval(timer);
            window.removeEventListener("online", online);
        };
    }, [lexoNjoftimet]);

    useEffect(() => {
        if (!toast) return;

        const timer = window.setTimeout(() => {
            setToast("");
        }, 4000);

        return () => window.clearTimeout(timer);
    }, [toast]);

    if (!aktiv) return null;

    return (
        <div className="fixed top-4 right-4 z-50">

            <button
                type="button"
                onClick={() => setHapur(!hapur)}
                aria-label={`Njoftimet: ${palexuar} te palexuara`}
                aria-expanded={hapur}
                className="relative rounded-full border bg-white p-3 shadow text-black"
            >
                🔔

                {palexuar > 0 && (
                    <span className="absolute -top-2 -right-2 rounded-full bg-red-600 px-2 text-xs text-white">
                        {palexuar}
                    </span>
                )}
            </button>

            {hapur && (
                <div className="absolute right-0 mt-3 w-72 max-w-[90vw] max-h-[70vh] overflow-y-auto rounded-xl border bg-white p-4 shadow-lg text-black">

                    <h2 className="text-lg font-semibold">
                        Njoftimet
                    </h2>

                    <p className="mb-3 text-sm text-gray-500">
                        {palexuar} te palexuara
                    </p>

                    {gabimi && (
                        <p role="alert" className="text-sm text-orange-600">
                            {gabimi}
                        </p>
                    )}

                    {njoftimet.length === 0 && (
                        <p>Ende nuk ke njoftime.</p>
                    )}

                    {njoftimet.map((n) => (
                        <div
                            key={n.id}
                            className={`mb-2 rounded-lg border p-3 ${
                                n.read_at
                                    ? "bg-gray-50"
                                    : "bg-blue-50"
                            }`}
                        >
                            <p className="font-medium">
                                {n.mesazhi}
                            </p>

                            <p className="text-xs text-gray-500">
                                {n.read_at
                                    ? "I lexuar"
                                    : "I palexuar"}
                            </p>

                            <p className="text-xs text-gray-500">
                                Kerkesa: {n.kerkesa_id}
                            </p>

                            <a
                                href={`/njoftimet/${encodeURIComponent(n.id)}`}
                                className="mt-2 inline-block text-sm font-medium text-blue-700"
                            >
                                Hap kerkesen
                            </a>
                        </div>
                    ))}
                </div>
            )}

            {toast && (
                <div
                    role="status"
                    className="fixed bottom-5 right-5 max-w-[90vw] rounded-lg bg-green-700 p-4 text-white shadow-lg"
                >
                    {toast}
                </div>
            )}
        </div>
    );
}