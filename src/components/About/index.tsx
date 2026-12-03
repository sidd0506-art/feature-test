import { portfolio } from "../../data/portfolio";

export function About() {
  return (
    <section id="about" className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">About</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300">{portfolio.bio}</p>
      </div>
    </section>
  );
}
