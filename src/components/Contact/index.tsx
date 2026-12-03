import { portfolio } from "../../data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Contact</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300">
          Email me at{" "}
          <a className="font-semibold text-indigo-600 underline" href={`mailto:${portfolio.email}`}>
            {portfolio.email}
          </a>
        </p>
      </div>
    </section>
  );
}
