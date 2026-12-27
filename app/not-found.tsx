import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="wrap">
        <p className="eyebrow">Page not found</p>
        <h1>That page isn’t here.</h1>
        <p>
          <Link href="/">Back to MetroReach Group</Link>
        </p>
      </div>
    </section>
  );
}
