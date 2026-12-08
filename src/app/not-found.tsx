import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section bg-sand">
      <div className="container section-head">
        <span className="eyebrow">Page not found</span>
        <h1 className="h2">This page has moved or doesn’t exist</h1>
        <Link href="/" className="btn btn-primary btn-lg">
          Back to home
        </Link>
      </div>
    </section>
  );
}
