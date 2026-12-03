
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function Kerkesa({ params }: Props) {
  const { id } = await params;

  return (
    <main>
      <h1>Kerkesa per vend</h1>

      <p>
        Per te derguar kerkesen dhe per ta percjelle statusin,
        perdor faqen e detajeve te udhetimit.
      </p>

      <Link href={"/udhetimi/" + id}>
        Kthehu te detajet e udhetimit
      </Link>
    </main>
  );
}
