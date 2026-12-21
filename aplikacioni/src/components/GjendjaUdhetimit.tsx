
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Kerkesa = {
  id: string;
  udhetar_id?: string;
  status: "ne_pritje" | "e_pranuar";
  krijuar_me: string;
};

type Gjendja = {
  roli: "shofer" | "udhetar";
  udhetimi: {
    id: string;
    nisja: string;
    destinacioni: string;
    ora: string;
    vendtakimi: string;
    vende: number;
  };
  kerkesa?: Kerkesa | null;
  kerkesat?: Kerkesa[];
};

export default function GjendjaUdhetimit({
  udhetimId,
}: {
  udhetimId: string;
}) {
  const [gjendja, setGjendja] = useState<Gjendja | null>(null);
  const [paralajmerimi, setParalajmerimi] = useState("");
  const [mesazhi, setMesazhi] = useState("");
  const [dukeVepruar, setDukeVepruar] = useState(false);
  const neLexim = useRef(false);

  const url = `/api/udhetimet/${udhetimId}/gjendja`;

  const lexoGjendjen = useCallback(async () => {
    if (neLexim.current) return;

    neLexim.current = true;

    try {
      const response = await fetch(url, {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          setParalajmerimi("Hyr me GitHub per te vazhduar.");
        } else if (response.status === 403) {
          setParalajmerimi("Nuk ke leje per kete udhetim.");
        } else {
          setParalajmerimi("Po rilidhemi...");
        }
        return;
      }

      setGjendja(data as Gjendja);
      setParalajmerimi("");
    } catch {
      setParalajmerimi("Po rilidhemi...");
    } finally {
      neLexim.current = false;
    }
  }, [url]);

  useEffect(() => {
    void lexoGjendjen();

    const timer = window.setInterval(() => {
      void lexoGjendjen();
    }, 5000);

    const kurRikthehetInterneti = () => {
      void lexoGjendjen();
    };

    window.addEventListener("online", kurRikthehetInterneti);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("online", kurRikthehetInterneti);
    };
  }, [lexoGjendjen]);

  async function dergoKerkese() {
    setDukeVepruar(true);
    setMesazhi("Kerkesa po dergohet...");

    try {
      const response = await fetch("/api/kerkesat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ udhetimId }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMesazhi(
          data.code === "pa_vende"
            ? "Nuk ka vende te lira."
            : data.code === "hyr"
              ? "Hyr me GitHub fillimisht."
              : "Kerkesa nuk u dergua. Provo perseri."
        );
        return;
      }

      setMesazhi(
        data.code === "ekziston"
          ? "Ti tashme ke nje kerkese per kete udhetim."
          : "Kerkesa u dergua me sukses."
      );

      await lexoGjendjen();
    } catch {
      setMesazhi("Nuk u lidhme me serverin. Provo perseri.");
    } finally {
      setDukeVepruar(false);
    }
  }

  async function pranoKerkesen(kerkesaId: string) {
    setDukeVepruar(true);
    setMesazhi("Kerkesa po pranohet...");

    try {
      const response = await fetch(
        `/api/kerkesat/${kerkesaId}/prano`,
        { method: "POST" }
      );

      const data = await response.json();

      if (!response.ok) {
        setMesazhi(
          data.rezultati === "pa_vende"
            ? "Nuk ka me vende te lira."
            : "Kerkesa nuk u pranua. Provo perseri."
        );
        return;
      }

      setMesazhi(
        data.rezultati === "veq_pranuar"
          ? "Kjo kerkese eshte pranuar me pare."
          : "Kerkesa u pranua me sukses."
      );

      await lexoGjendjen();
    } catch {
      setMesazhi("Nuk u lidhme me serverin. Provo perseri.");
    } finally {
      setDukeVepruar(false);
    }
  }

  if (!gjendja) {
    return (
      <section>
        <p>Gjendja e udhetimit po lexohet...</p>
        {paralajmerimi && <p role="alert">{paralajmerimi}</p>}
      </section>
    );
  }

  return (
    <section>
      <h2>Gjendja aktuale e udhetimit</h2>

      <p>
        {gjendja.udhetimi.nisja} - {gjendja.udhetimi.destinacioni}
      </p>

      <p>Ora: {gjendja.udhetimi.ora}</p>
      <p>
        Vende te lira: <strong>{gjendja.udhetimi.vende}</strong>
      </p>

      {paralajmerimi && (
        <p role="alert">{paralajmerimi}</p>
      )}

      {gjendja.roli === "udhetar" && (
        <>
          {gjendja.kerkesa ? (
            <p role="status">
              Statusi i kerkeses:{" "}
              <strong>
                {gjendja.kerkesa.status === "ne_pritje"
                  ? "Ne pritje"
                  : "E pranuar"}
              </strong>
            </p>
          ) : gjendja.udhetimi.vende > 0 ? (
            <button
              type="button"
              onClick={dergoKerkese}
              disabled={dukeVepruar}
            >
              {dukeVepruar ? "Duke derguar..." : "Kerko vend"}
            </button>
          ) : (
            <p>Nuk ka vende te lira.</p>
          )}
        </>
      )}

      {gjendja.roli === "shofer" && (
        <>
          <h3>Kerkesat per kete udhetim</h3>

          {!gjendja.kerkesat?.length ? (
            <p>Ende nuk ka kerkesa.</p>
          ) : (
            <ul>
              {gjendja.kerkesat.map((kerkesa) => (
                <li key={kerkesa.id}>
                  <p>
                    Udhetari: {kerkesa.udhetar_id}
                  </p>

                  <p>
                    Statusi:{" "}
                    {kerkesa.status === "ne_pritje"
                      ? "Ne pritje"
                      : "E pranuar"}
                  </p>

                  {kerkesa.status === "ne_pritje" && (
                    <button
                      type="button"
                      onClick={() => pranoKerkesen(kerkesa.id)}
                      disabled={dukeVepruar || gjendja.udhetimi.vende <= 0}
                    >
                      Prano kerkesen
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {mesazhi && <p role="status">{mesazhi}</p>}

      <p>
        <small>Gjendja kontrollohet automatikisht cdo 5 sekonda.</small>
      </p>
    </section>
  );
}
