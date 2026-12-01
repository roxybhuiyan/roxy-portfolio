import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell case-study">
      <header className="case-header">
        <p className="eyebrow"><span aria-hidden="true" /> 404</p>
        <h1>Page missing<span>.</span></h1>
        <p>Return to the homepage to find the portfolio and project case studies.</p>
        <Link className="button button-primary" href="/">Back to homepage</Link>
      </header>
    </section>
  );
}
