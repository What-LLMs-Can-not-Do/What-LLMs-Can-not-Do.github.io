import { Link } from "react-router-dom";
import TopicsSection from "./TopicsSection.jsx";

const logoSrc = `${import.meta.env.BASE_URL}logo_cropped.png`;

const ORGANIZERS = [
  { name: "Lukas Edman", affiliation: "TU Munich" },
  { name: "Hanna Shcharbakova", affiliation: "TU Munich" },
  { name: "JiWoo Hwang", affiliation: "TU Munich" },
  { name: "Sophie Henning", affiliation: "TU Munich" },
  { name: "Sara Candussio", affiliation: "University of Trieste" },
  { name: "Marianne de Heer Kloots", affiliation: "University of Amsterdam" },
  { name: "Maike Züfle", affiliation: "KIT Karlsruhe" },
  { name: "Kathy Hämmerl", affiliation: "TU Munich" },
  { name: "Vilém Zouhar", affiliation: "ETH Zurich" },
  { name: "Lisa Bylinina", affiliation: "Utrecht University" },
  { name: "Leonie Weissweiler", affiliation: "Leipzig University" },
  { name: "Alexander Fraser", affiliation: "TU Munich" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
      <h1 className="!mt-0 text-center text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
        What LLMs Can(not) Do
      </h1>
      <div className="mt-8 flex flex-col items-center text-center">
        <img
          src={logoSrc}
          alt="What LLMs Can(not) Do logo: a human beating a robot at rock-paper-scissors"
          className="w-full max-w-md object-contain"
        />
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
          A living survey of benchmarks that compare large language models with
          humans.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/table"
            className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Browse the table
          </Link>
          <Link
            to="/cfp"
            className="inline-flex items-center rounded-md bg-slate-700 px-4 py-2 text-sm font-medium text-white hover:bg-slate-600"
          >
            Call for Papers
          </Link>
          <Link
            to="/contribute"
            className="inline-flex items-center rounded-md bg-slate-500 px-4 py-2 text-sm font-medium text-white hover:bg-slate-400"
          >
            Contribute
          </Link>
          <Link
            to="/subscribe"
            className="inline-flex items-center rounded-md bg-slate-400 px-4 py-2 text-sm font-medium text-white hover:bg-slate-300"
          >
            Subscribe
          </Link>
        </div>
      </div>

      <section className="mt-16 space-y-3 border-t border-slate-200 pt-10">
        <h2 className="text-lg font-semibold text-slate-900">About</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          LLMs can do a lot these days, but what <em>can&apos;t</em> they do?
          Which tasks can humans still do better? We&apos;re looking to gather
          all of the research into this and make it easily accessible for anyone
          interested.
        </p>
        <p className="mt-6 text-sm leading-relaxed text-slate-600">
          We&apos;ve been accepted as a workshop for COLING 2027 (May 13-14)! See our{" "}
          <Link
            to="/cfp"
            className="font-medium text-slate-800 underline hover:text-slate-950"
          >
            Call for Papers
          </Link>
          . See you in Macau!
        </p>
      </section>

      <TopicsSection />

      <section className="mt-12 space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">Organizers</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {ORGANIZERS.map(({ name, affiliation }) => (
            <li key={name} className="text-sm leading-relaxed text-slate-600">
              <span className="font-medium text-slate-800">{name}</span>
              <span className="text-slate-500"> ({affiliation})</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">Contact</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          <a
            href="mailto:contact@what-llms-can-not-do.org"
            className="font-medium text-slate-800 underline hover:text-slate-950"
          >
            contact@what-llms-can-not-do.org
          </a>
        </p>
      </section>
    </main>
  );
}
