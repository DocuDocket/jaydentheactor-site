
import Image from "next/image";
import Link from "next/link";

const credits = [
  { production: "Beetlejuice", role: "Beetlejuice", date: "Nov 2025" },
  { production: "The Wizard of Oz Jr.", role: "Scarecrow", date: "Jul 2025" },
  { production: "The Little Mermaid Jr.", role: "Sebastian", date: "Jun 2025" },
  { production: "Shrek Jr.", role: "Donkey", date: "Feb 2025" },
  { production: "Beauty and the Beast Jr.", role: "Beast", date: "Nov 2024" },
  { production: "Moana Jr.", role: "Tamatoa", date: "Jun 2024" },
  { production: "Camp Rock Jr.", role: "Luke", date: "Apr 2024" },
  { production: "Finding Nemo Jr.", role: "Nemo", date: "Nov 2023" },
  { production: "The Sound of Music Jr.", role: "Friedrich", date: "Jul 2023" },
  { production: "The Addams Family Jr.", role: "Lucas", date: "Jun 2023" },
  { production: "Descendants: The Musical Jr.", role: "Jay", date: "Feb 2023" },
  { production: "Frozen Jr.", role: "Ensemble", date: "Nov 2022" },
];

const skills = [
  "Stage Acting",
  "Musical Theatre",
  "Singing",
  "Improvisation",
  "Physical Comedy",
  "Comedic Timing",
  "Cold Reading",
  "Dance & Choreography",
  "Vocal Projection",
  "Memorization",
  "Ensemble Work",
  "Stage Presence",
  "Taking Direction",
  "Martial Arts",
  "Tumbling",
  "Soccer",
];

const skillColors = [
  "bg-blue-100 text-blue-800",
  "bg-purple-100 text-purple-800",
  "bg-amber-100 text-amber-800",
  "bg-emerald-100 text-emerald-800",
  "bg-pink-100 text-pink-800",
];

const specifications = [
  { label: "Playing Age", value: "8–13" },
  { label: "Union Status", value: "Non-Union" },
  { label: "Height", value: "4'8\"" },
  { label: "Weight", value: "71 lbs" },
  { label: "Hair", value: "Dark Brown / Black" },
  { label: "Eyes", value: "Brown" },
  { label: "Clothing Size", value: "12Y" },
  { label: "Shoe Size", value: "6.5" },
];

export default function ResumePage() {
  return (
    <div className="container-pad py-10 sm:py-14">

      {/* RESUME HERO */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 text-white shadow-xl">

        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

        <div className="relative grid items-center gap-8 p-6 sm:p-10 md:grid-cols-3">

          {/* Headshot */}
          <div className="mx-auto w-full max-w-[250px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-4 border-white/20 shadow-2xl">
              <Image
                src="/images/hero.jpg"
                alt="Jayden E. actor headshot"
                fill
                priority
                sizes="250px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Actor Information */}
          <div className="text-center md:col-span-2 md:text-left">

            <p className="text-xs font-bold tracking-widest text-cyan-300">
              PROFESSIONAL ACTING PORTFOLIO
            </p>

            <h1 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl">
              Jayden E.
            </h1>

            <p className="mt-3 text-xl text-blue-100">
              Actor | Musical Theatre Performer
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
              {["Playing Age: 8–12", "Non-Union", "Florida Based"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            <p className="mt-5 leading-relaxed text-slate-300">
              Available for television, film, commercials,
              and theatrical productions nationwide.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">

              <a
                href="/resume/Jayden_E_Resume.pdf"
                download
                className="rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-600"
              >
                ↓ Download Resume (PDF)
              </a>

              <Link
                href="/book"
                className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Book Jayden
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* CAREER HIGHLIGHTS */}
      <section className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">

        {[
          { number: credits.length, label: "Stage Productions", color: "text-blue-600" },
          { number: "2022", label: "Performing Since", color: "text-purple-600" },
          { number: "8–12", label: "Playing Age", color: "text-orange-600" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="card p-4 text-center sm:p-6"
          >
            <p className={`text-3xl font-extrabold sm:text-4xl ${stat.color}`}>
              {stat.number}
            </p>

            <p className="mt-2 text-xs font-medium text-slate-600 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}

      </section>

      {/* ABOUT JAYDEN */}
      <section className="card mt-8 p-6 sm:p-8">

        <p className="text-xs font-bold tracking-widest text-blue-700">
          MEET THE ACTOR
        </p>

        <h2 className="mt-2 text-3xl font-bold tracking-tight">
          About Jayden
        </h2>

        <div className="mt-4 space-y-4 leading-relaxed text-slate-700">

          <p>
            Jayden is a young actor with strong stage training
            and production experience through the Florida
            Academy of Performing Arts (FAOPA), where he
            has performed in numerous musical theatre
            productions since 2022.
          </p>

          <p>
            He is comfortable taking direction, learning
            material quickly, and delivering expressive
            performances, whether a character calls for
            heart, humor, or high energy.
          </p>

          <p>
            Jayden brings a bright personality, strong focus,
            and a confident on-camera smile. He is excited
            to explore new opportunities in television,
            film, commercials, and theatre while bringing
            characters to life with authenticity and creativity.
          </p>

        </div>
      </section>

      {/* THEATRICAL CREDITS */}
      <section className="card mt-8 overflow-hidden">

        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 p-6 text-white sm:p-8">

          <p className="text-xs font-bold tracking-widest text-blue-200">
            PERFORMANCE EXPERIENCE
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Theatrical Credits
          </h2>

          <p className="mt-2 text-sm text-blue-100">
            Florida Academy of Performing Arts (FAOPA)
          </p>

          <p className="mt-1 text-sm text-blue-100">
            Director: Heather Stump
          </p>

        </div>

        {/* Desktop Column Headings */}
        <div className="hidden grid-cols-[2fr_1fr_120px] gap-4 border-b border-slate-200 bg-slate-100 px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-600 sm:grid sm:px-8">
          <span>Production</span>
          <span>Role</span>
          <span>Date</span>
        </div>

        {/* Production Credits */}
        {credits.map((credit, index) => (
          <div
            key={credit.production}
            className={`grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-slate-100 px-6 py-4 transition hover:bg-blue-100/70 sm:grid-cols-[2fr_1fr_120px] sm:px-8 ${
              index % 2 === 0 ? "bg-white/90" : "bg-blue-50/60"
            }`}
          >
            <span className="font-semibold text-slate-900">
              {credit.production}
            </span>

            <span className="col-start-1 row-start-2 text-sm font-semibold text-blue-700 sm:col-start-2 sm:row-start-1">
              {credit.role}
            </span>

            <span className="col-start-2 row-start-1 row-span-2 text-sm text-slate-500 sm:col-start-3 sm:row-span-1">
              {credit.date}
            </span>
          </div>
        ))}

      </section>

      {/* TRAINING AND SPECIAL SKILLS */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">

        {/* Training */}
        <section className="card p-6 sm:p-8">

          <p className="text-xs font-bold tracking-widest text-purple-700">
            EDUCATION & DEVELOPMENT
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            Professional Training
          </h2>

          <div className="mt-5 rounded-2xl border-l-4 border-purple-500 bg-purple-50 p-5">

            <h3 className="text-lg font-bold text-slate-900">
              Florida Academy of Performing Arts
            </h3>

            <p className="mt-2 font-medium text-purple-800">
              Musical Theatre Performance
            </p>

            <p className="mt-2 text-sm text-slate-600">
              2022–Present
            </p>

            <p className="mt-1 text-sm text-slate-600">
              Brandon, Florida
            </p>

            <a
              href="https://faopa.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-purple-700 hover:underline"
            >
              Visit FAOPA Website ↗
            </a>

          </div>

          <Link
            href="/media"
            className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:underline"
          >
            Explore Performance Photos →
          </Link>

        </section>

        {/* Skills */}
        <section className="card p-6 sm:p-8">

          <p className="text-xs font-bold tracking-widest text-orange-700">
            VERSATILITY & TALENT
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            Special Skills
          </h2>

          <div className="mt-5 flex flex-wrap gap-2">

            {skills.map((skill, index) => (
              <span
                key={skill}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition hover:scale-105 ${
                  skillColors[index % skillColors.length]
                }`}
              >
                {skill}
              </span>
            ))}

          </div>

        </section>
      </div>

      {/* TALENT SPECIFICATIONS */}
      <section className="card mt-8 p-6 sm:p-8">

        <p className="text-xs font-bold tracking-widest text-emerald-700">
          CASTING INFORMATION
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Talent Specifications
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">

          {specifications.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {spec.label}
              </p>

              <p className="mt-2 font-bold text-slate-900">
                {spec.value}
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* BOOKING SECTION */}
      <section className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 p-8 text-center text-white shadow-xl sm:p-12">

        <p className="text-xs font-bold tracking-widest text-cyan-300">
          LET'S WORK TOGETHER
        </p>

        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          Interested in Casting Jayden?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-blue-100">
          For casting opportunities, audition requests,
          production inquiries, and professional bookings,
          please contact Jayden's parent and booking contact.
        </p>

        <p className="mt-5 font-semibold">
          Michael Eligon
        </p>

        <a
          href="mailto:michael@jaydentheactor.com"
          className="mt-2 inline-block break-all text-cyan-300 hover:underline"
        >
          michael@jaydentheactor.com
        </a>

        <div className="mt-2">
          <a
            href="tel:18134554441"
            className="text-blue-100 hover:underline"
          >
            813-455-4441
          </a>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">

          <Link
            href="/book"
            className="rounded-xl bg-blue-500 px-7 py-3 font-semibold text-white transition hover:bg-blue-600"
          >
            Book Jayden
          </Link>

          <a
            href="/resume/Jayden_E_Resume.pdf"
            download
            className="rounded-xl border border-white/40 bg-white/10 px-7 py-3 font-semibold text-white transition hover:bg-white/20"
          >
            ↓ Download PDF
          </a>

        </div>

      </section>

    </div>
  );
}
