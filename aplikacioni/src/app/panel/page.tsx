
import Link from "next/link";
import Hyrja from "@/components/Hyrja";
import GjendjaUdhetimit from "@/components/GjendjaUdhetimit";
import { getSql } from "@/lib/db";
import { profiliIm } from "@/lib/lejet";
import { ruajOren } from "./actions";

export const dynamic = "force-dynamic";

const mesazhet: Record<string, string> = {
  hyr: "Hyr ne llogari para se te ndryshosh udhetimin.",
  ndaluar: "Nuk ke leje per kete udhetim. Ora nuk ndryshoi.",
  fushe: "Shkruaj nje ore te vlefshme, p.sh. 08:25.",
  ruajtur: "Ora u ruajt me sukses.",
  databaza: "Nuk u lidhme me databazen. Kontrollo Neon dhe provo perseri.",
};

type UdhetimShoferi = {
  id: string;
  nisja: string;
  destinacioni: string;
  ora: string;
  vende: number;
};

export default async function Panel({
  searchParams,
}: {
  searchParams: Promise<{ m?: string }>;
}) {
  const { m } = await searchParams;

  let p;

  try {
    p = await profiliIm();
  } catch {
    return (
      <main className="app-shell">
        <h1>Paneli im</h1>
        <p role="alert">{mesazhet.databaza}</p>
        <Link href="/">Kthehu te udhetimet</Link>
      </main>
    );
  }

  let udhetimet: UdhetimShoferi[] = [];
  let gabimDatabaze = false;

  if (p?.roli === "shofer") {
    try {
      const sql = getSql();

      udhetimet = (await sql`
        SELECT id, nisja, destinacioni, ora, vende
        FROM udhetimet
        WHERE shofer_id = ${p.id}
        ORDER BY ora
      `) as UdhetimShoferi[];
    } catch {
      gabimDatabaze = true;
    }
  }

  return (
    <main className="app-shell">
      <h1>Paneli im</h1>

      {m && mesazhet[m] && (
        <p role="status">{mesazhet[m]}</p>
      )}

      {!p ? (
        <p>Hyr me GitHub per te pare profilin tend.</p>
      ) : (
        <>
          <p>
            Pershendetje, {p.emri}. Roli yt eshte:{" "}
            <strong>{p.roli}</strong>.
          </p>

          <p>
            ID ime GitHub: <code>{p.id}</code>
          </p>
        </>
      )}

      <Hyrja brenda={Boolean(p)} />

      {p?.roli === "shofer" && (
        <section>
          <h2>Udhetimet e mia</h2>

          {gabimDatabaze ? (
            <p role="alert">{mesazhet.databaza}</p>
          ) : udhetimet.length === 0 ? (
            <p>Nuk ke ende udhetime te caktuara.</p>
          ) : (
            udhetimet.map((udhetimi) => (
              <article key={udhetimi.id}>
                <h3>
                  {udhetimi.nisja} - {udhetimi.destinacioni}
                </h3>

                <p>Ora aktuale: {udhetimi.ora}</p>

                <form action={ruajOren}>
                  <input
                    type="hidden"
                    name="id"
                    value={udhetimi.id}
                  />

                  <label htmlFor={`ora-${udhetimi.id}`}>
                    Ndrysho oren
                  </label>{" "}

                  <input
                    id={`ora-${udhetimi.id}`}
                    name="ora"
                    type="time"
                    defaultValue={udhetimi.ora}
                    required
                  />{" "}

                  <button type="submit">Ruaj oren</button>
                </form>

                <GjendjaUdhetimit udhetimId={udhetimi.id} />

                <hr />
              </article>
            ))
          )}
        </section>
      )}

      {p?.roli === "udhetar" && (
        <p>
          Si udhetar, mund t'i shohesh udhetimet, por nuk mund ta
          ndryshosh oren e shoferit.
        </p>
      )}

      <p>
        <Link href="/">Kthehu te udhetimet</Link>
      </p>
    </main>
  );
}
