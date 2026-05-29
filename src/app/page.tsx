import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  CircleDot,
  Factory,
  MapPin,
  Menu,
  MoveRight,
  PlugZap,
  ShieldCheck,
  SunMedium,
  Waves,
  Wind,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Company", href: "#company", hasChevron: true },
  { label: "Solutions", href: "#solutions" },
  { label: "News", href: "#news" },
];

const industries: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Factory,
    title: "Industrial campuses",
    description:
      "On-site renewables and demand-response programs for energy-intensive operations.",
  },
  {
    icon: Building2,
    title: "Commercial real estate",
    description:
      "Portfolio-level upgrades that lower operating cost without disrupting tenants.",
  },
  {
    icon: PlugZap,
    title: "Grid modernization",
    description:
      "Storage, microgrids, and controls that keep critical infrastructure online.",
  },
  {
    icon: SunMedium,
    title: "Solar deployment",
    description:
      "Permitting, procurement, and delivery for utility-scale and distributed solar.",
  },
  {
    icon: Wind,
    title: "Wind partnerships",
    description:
      "Site strategy, offtake modeling, and operating programs for wind assets.",
  },
  {
    icon: Waves,
    title: "Water systems",
    description:
      "Resilient energy plans for treatment, desalination, and coastal facilities.",
  },
];

const stats = [
  { value: "4.8GW", label: "Clean capacity planned and delivered" },
  { value: "62%", label: "Average energy cost reduction target" },
  { value: "18", label: "Countries with active project teams" },
  { value: "24/7", label: "Operational monitoring coverage" },
];

const projects = [
  {
    title: "Mojave Solar Loop",
    location: "California, USA",
    category: "Solar + Storage",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=85",
  },
  {
    title: "North Sea Wind Hub",
    location: "Esbjerg, Denmark",
    category: "Offshore Wind",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=85",
  },
  {
    title: "Atlas Grid Campus",
    location: "Marrakesh, Morocco",
    category: "Microgrid",
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1400&q=85",
  },
];

const news = [
  "Hydra launches a 600MWh storage partnership for industrial parks.",
  "New procurement desk helps municipalities lock in long-term clean power.",
  "Field teams publish guidance for faster interconnection reviews.",
];

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2" aria-label="Hydra home">
      <span className="grid size-7 place-items-center rounded-full border-2 border-current text-[13px] font-black leading-none">
        C
      </span>
      <span className="text-3xl font-semibold tracking-[-0.03em]">Hydra</span>
    </a>
  );
}

function ArrowButton({
  label,
  href,
  variant = "lime",
}: {
  label: string;
  href: string;
  variant?: "lime" | "dark" | "light";
}) {
  const styles = {
    lime: "bg-lime-200 text-ink hover:bg-lime-100",
    dark: "bg-ink text-lime-100 hover:bg-black",
    light: "bg-white text-ink hover:bg-lime-100",
  };

  return (
    <a
      href={href}
      className={`group inline-flex h-14 items-center overflow-hidden rounded-full text-lg font-medium shadow-sm transition ${styles[variant]}`}
    >
      <span className="px-7">{label}</span>
      <span className="grid h-14 w-14 place-items-center rounded-full bg-current/10 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight className="size-6" aria-hidden="true" />
      </span>
    </a>
  );
}

function DesktopNav() {
  return (
    <nav className="pointer-events-auto hidden items-center gap-12 rounded-md bg-white/92 px-8 py-7 text-ink shadow-[0_18px_55px_rgba(0,0,0,0.16)] backdrop-blur md:flex">
      <Logo />
      <div className="flex items-center gap-10 font-mono text-lg uppercase tracking-normal">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex items-center gap-2 transition hover:text-forest"
          >
            {item.label}
            {item.hasChevron ? (
              <ChevronDown className="size-5" aria-hidden="true" />
            ) : null}
          </a>
        ))}
      </div>
    </nav>
  );
}

function MobileNav() {
  return (
    <details className="group pointer-events-auto relative md:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between rounded-md bg-white/94 px-5 py-4 text-ink shadow-[0_18px_45px_rgba(0,0,0,0.18)] backdrop-blur [&::-webkit-details-marker]:hidden">
        <Logo />
        <span className="grid size-11 place-items-center rounded-full bg-ink text-white">
          <Menu className="size-5" aria-hidden="true" />
        </span>
      </summary>
      <div className="absolute left-0 right-0 top-[calc(100%+0.6rem)] rounded-md bg-white/96 p-4 text-ink shadow-[0_18px_45px_rgba(0,0,0,0.18)] backdrop-blur">
        <div className="grid gap-1 font-mono text-base uppercase">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center justify-between rounded-md px-3 py-3 transition hover:bg-neutral-100"
            >
              {item.label}
              {item.hasChevron ? (
                <ChevronDown className="size-4" aria-hidden="true" />
              ) : null}
            </a>
          ))}
        </div>
      </div>
    </details>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-2 font-mono text-sm uppercase tracking-normal text-forest">
      <CircleDot className="size-4" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-stone text-ink">
      <section className="relative min-h-svh overflow-hidden bg-ink text-white">
        <Image
          src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=2600&q=85"
          alt="Wind turbines over green fields"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(20,26,22,0.52)]" />
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 z-20 px-4 py-5 sm:px-8">
          <div className="flex items-start justify-between gap-5">
            <DesktopNav />
            <MobileNav />
            <div className="hidden items-center md:flex">
              <ArrowButton label="Contact Us" href="#contact" variant="dark" />
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col items-center justify-center px-5 pb-24 pt-36 text-center sm:px-8">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono text-sm uppercase tracking-normal text-lime-100 backdrop-blur">
            Clean energy systems
          </p>
          <h1 className="max-w-6xl text-balance text-[clamp(3.4rem,8.6vw,9rem)] font-normal leading-[0.94] tracking-normal text-white">
            Sustainable Solutions for a Better Future
          </h1>
          <p className="mt-8 max-w-4xl text-balance text-xl leading-8 text-white/88 sm:text-2xl">
            Empowering businesses and communities to thrive in a low-carbon
            world through tailored clean energy solutions.
          </p>
          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
            <ArrowButton label="Start a Project" href="#contact" />
            <a
              href="#solutions"
              className="inline-flex h-14 items-center gap-3 rounded-full border border-white/30 bg-white/10 px-7 text-lg font-medium text-white backdrop-blur transition hover:border-lime-200 hover:text-lime-100"
            >
              Explore Solutions
              <MoveRight className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="absolute bottom-8 left-[23%] hidden text-4xl font-extralight text-white/70 lg:block"
          aria-hidden="true"
        >
          +
        </div>
        <a
          href="#company"
          className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 font-mono text-sm uppercase tracking-normal text-white/90"
        >
          Scroll Down
        </a>
      </section>

      <section id="company" className="bg-stone px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <SectionLabel>About Hydra</SectionLabel>
            <p className="max-w-sm text-lg leading-8 text-muted">
              We design, finance, and operate energy systems that help
              organizations move from ambition to measurable carbon reduction.
            </p>
          </div>
          <div>
            <h2 className="text-balance text-[clamp(2.5rem,6vw,6.6rem)] font-normal leading-[0.98] tracking-normal">
              End-to-end clean power, built around your site, your grid, and
              your operating reality.
            </h2>
          </div>
        </div>
      </section>

      <section
        id="solutions"
        className="border-y border-black/10 bg-white px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <SectionLabel>Solutions</SectionLabel>
              <h2 className="max-w-3xl text-5xl font-normal leading-none tracking-normal sm:text-7xl">
                Built for the sectors that move the world.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-muted lg:justify-self-end">
              Hydra combines development, analytics, procurement, and
              operations into one accountable partner for complex energy
              transitions.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-black/10 bg-black/10 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <article
                  key={industry.title}
                  className="group min-h-72 bg-stone p-7 transition hover:bg-lime-100"
                >
                  <div className="mb-16 flex items-center justify-between">
                    <span className="grid size-13 place-items-center rounded-full bg-white text-forest shadow-sm">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="size-5 text-muted transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-2xl font-medium tracking-normal">
                    {industry.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-muted">
                    {industry.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="relative min-h-[540px] overflow-hidden rounded-lg bg-black">
            <Image
              src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=85"
              alt="Energy infrastructure across a rural landscape"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 grid gap-4 rounded-md border border-white/15 bg-black/35 p-5 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-lime-200 text-ink">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <p className="font-mono text-sm uppercase tracking-normal text-lime-100">
                  Operational command center
                </p>
              </div>
              <p className="text-2xl leading-tight">
                Every project ships with monitoring, maintenance workflows, and
                measurable carbon accounting.
              </p>
            </div>
          </div>

          <div className="lg:pl-10">
            <SectionLabel>Delivery Model</SectionLabel>
            <h2 className="max-w-3xl text-5xl font-normal leading-none tracking-normal sm:text-7xl">
              From feasibility to live operations.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
              Our teams align engineering, financing, permitting, procurement,
              and asset operations so clean-energy programs keep moving after
              the announcement.
            </p>
            <div className="mt-10 grid gap-4">
              {[
                ["01", "Model the demand profile and grid constraints."],
                ["02", "Structure the mix of generation, storage, and controls."],
                ["03", "Deliver projects with live reporting and accountable operations."],
              ].map(([number, item]) => (
                <div
                  key={number}
                  className="grid grid-cols-[auto_1fr] gap-5 border-t border-white/15 py-5"
                >
                  <span className="font-mono text-sm text-lime-100">
                    {number}
                  </span>
                  <p className="text-xl leading-7 text-white/86">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lime-100 px-5 py-16 text-ink sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-lg border border-black/10 bg-black/10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.value} className="bg-lime-100 p-7 sm:p-9">
              <p className="text-5xl font-normal tracking-normal sm:text-6xl">
                {stat.value}
              </p>
              <p className="mt-5 max-w-52 text-base leading-6 text-forest">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-stone px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel>Recent Projects</SectionLabel>
              <h2 className="max-w-4xl text-5xl font-normal leading-none tracking-normal sm:text-7xl">
                Clean infrastructure with field-tested results.
              </h2>
            </div>
            <ArrowButton label="View Projects" href="#projects" variant="dark" />
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group overflow-hidden rounded-lg bg-white shadow-sm"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-neutral-200">
                  <Image
                    src={project.image}
                    alt={`${project.title} clean energy site`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 font-mono text-xs uppercase tracking-normal text-ink backdrop-blur">
                    {project.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <h3 className="text-3xl font-medium tracking-normal">
                        {project.title}
                      </h3>
                      <p className="mt-3 flex items-center gap-2 text-muted">
                        <MapPin className="size-4" aria-hidden="true" />
                        {project.location}
                      </p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition group-hover:bg-lime-200 group-hover:text-ink">
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="news" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionLabel>News</SectionLabel>
            <h2 className="text-5xl font-normal leading-none tracking-normal sm:text-7xl">
              Field notes from the transition.
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-lg border border-black/10 bg-black/10">
            {news.map((item, index) => (
              <a
                key={item}
                href="#news"
                className="group grid gap-5 bg-white p-6 transition hover:bg-stone sm:grid-cols-[auto_1fr_auto] sm:items-center"
              >
                <span className="font-mono text-sm text-forest">
                  0{index + 1}
                </span>
                <span className="text-2xl leading-tight">{item}</span>
                <ArrowUpRight
                  className="size-5 text-muted transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-ink px-5 py-24 text-white sm:px-8 lg:py-32">
        <Image
          src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2200&q=85"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-ink/68" />
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <SectionLabel>Start Now</SectionLabel>
            <h2 className="max-w-5xl text-balance text-[clamp(3rem,7vw,7.6rem)] font-normal leading-[0.95] tracking-normal">
              Build the energy system your next decade needs.
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="mb-8 max-w-lg text-xl leading-8 text-white/76">
              Share your sites, targets, and timeline. Hydra will shape the
              practical path from clean-energy strategy to operating assets.
            </p>
            <ArrowButton label="Contact Us" href="mailto:hello@hydra.energy" />
          </div>
        </div>
      </section>

      <footer className="bg-ink px-5 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
          <Logo />
          <div className="flex flex-wrap gap-5 font-mono text-sm uppercase tracking-normal text-white/60">
            <a href="#projects" className="transition hover:text-lime-100">
              Projects
            </a>
            <a href="#solutions" className="transition hover:text-lime-100">
              Solutions
            </a>
            <a href="#news" className="transition hover:text-lime-100">
              News
            </a>
            <a href="#contact" className="transition hover:text-lime-100">
              Contact
            </a>
          </div>
          <p className="text-sm text-white/50">Copyright 2026 Hydra</p>
        </div>
      </footer>
    </main>
  );
}
