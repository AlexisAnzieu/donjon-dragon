import type { Metadata } from "next";
import Link from "next/link";
import { cookies, headers } from "next/headers";
import { Grenze, Alegreya_Sans } from "next/font/google";
import {
  GiTreasureMap,
  GiDragonHead,
  GiHearts,
  GiCharacter,
  GiCrossedSwords,
  GiMusicalNotes,
  GiCandleLight,
  GiScrollUnfurled,
  GiDoubleDragon,
} from "react-icons/gi";
import { FaGithub } from "react-icons/fa";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import BoardIllustration from "./components/landing/BoardIllustration";
import {
  copy,
  LANG_COOKIE_NAME,
  pickLang,
  type Lang,
} from "./components/landing/copy";
import { buildAuthRedirectUrl } from "@/lib/auth-redirect";

const display = Grenze({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-display",
});

const body = Alegreya_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
});

const icons = {
  map: GiTreasureMap,
  dragon: GiDragonHead,
  heart: GiHearts,
  hero: GiCharacter,
  swords: GiCrossedSwords,
  music: GiMusicalNotes,
  light: GiCandleLight,
  scroll: GiScrollUnfurled,
};

const litPads: Record<number, string> = {
  2: "bg-ember text-night",
  5: "bg-[#2f8f83] text-bone",
  6: "bg-wine text-bone ring-2 ring-ember",
};

const ledColors = [
  "#ff4a2a",
  "#ff5a32",
  "#ff6b3d",
  "#ff7a45",
  "#ff8a4f",
  "#ff9a58",
  "#ffa862",
  "#ffb36b",
  "#ffa862",
  "#ff9a58",
  "#ff8a4f",
  "#ff7a45",
  "#ff6b3d",
  "#ff5a32",
];

const ticketEdge = `polygon(0 0, 100% 0, ${Array.from({ length: 21 }, (_, i) =>
  `${i * 5}% ${i % 2 ? "100%" : "calc(100% - 8px)"}`
)
  .reverse()
  .join(", ")})`;

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

async function resolveLang(searchParams: PageProps["searchParams"]) {
  const { lang } = await searchParams;
  const headerList = await headers();
  const cookieStore = await cookies();
  return pickLang(
    lang,
    headerList.get("accept-language"),
    cookieStore.get(LANG_COOKIE_NAME)?.value
  );
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const lang = await resolveLang(searchParams);
  return {
    title: copy[lang].meta.title,
    description: copy[lang].meta.description,
    alternates: {
      languages: { fr: "/?lang=fr", en: "/?lang=en" },
    },
  };
}

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex h-12 items-center rounded-full bg-ember px-6 text-[17px] font-bold text-night transition-colors hover:bg-ember-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember"
    >
      {children}
    </a>
  );
}

export default async function Home({ searchParams }: PageProps) {
  const lang: Lang = await resolveLang(searchParams);
  const t = copy[lang];
  let loginUrl = "/";

  try {
    loginUrl = buildAuthRedirectUrl("/dashboard");
  } catch (error) {
    console.error("Failed to build login URL for homepage CTA", error);
  }

  return (
    <div
      lang={lang}
      className={`${display.variable} ${body.variable} bg-night font-body text-[17px] leading-relaxed text-bone`}
    >
      <Navigation lang={lang} variant="landing" />

      {/* Hero */}
      <section className="px-[max(5vw,16px)] pb-16 pt-8 lg:pb-24 lg:pt-14">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.4rem)] font-semibold leading-[1.04]">
              {t.hero.title}
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg text-bone/80">{t.hero.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href={loginUrl}>{t.hero.primary}</PrimaryButton>
              <Link
                href="/monsters"
                className="inline-flex h-12 items-center rounded-full border border-bone/30 px-6 text-[17px] font-medium transition-colors hover:border-bone hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember"
              >
                {t.hero.secondary}
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2 text-[15px] text-bone/60">
              <span className="live-dot inline-block h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
              {t.hero.note}
            </p>
          </div>

          <figure className="relative min-w-0">
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[22px] bg-wine sm:translate-x-5 sm:translate-y-5"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[18px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
              <BoardIllustration t={t.board} />
            </div>
            <figcaption className="relative mt-8 text-sm text-bone/50">
              {t.hero.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Features */}
      <section className="bg-bone px-[max(5vw,16px)] py-16 text-night lg:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-4">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.06]">
              {t.features.title}
            </h2>
            <p className="mt-5 max-w-[30rem] text-night/75">{t.features.intro}</p>
          </div>
          <ul className="grid min-w-0 gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {t.features.items.map((item) => {
              const Icon = icons[item.icon as keyof typeof icons];
              return (
                <li key={item.title} className="min-w-0 border-t border-night/15 pb-8 pt-6">
                  <div className="flex items-center gap-3">
                    <Icon className="h-8 w-8 shrink-0 text-wine" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-night/75">{item.text}</p>
                  {"link" in item && item.link ? (
                    <Link
                      href={item.link.href}
                      className="mt-3 inline-flex min-h-11 items-center font-bold text-wine underline decoration-wine/30 underline-offset-4 hover:decoration-wine"
                    >
                      {item.link.label} →
                    </Link>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* At the table */}
      <section className="bg-wine px-[max(5vw,16px)] py-16 lg:py-24">
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[44rem]">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.06]">
              {t.table.title}
            </h2>
            <p className="mt-5 text-bone/80">{t.table.intro}</p>
          </div>

          <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
            {/* Thermal ticket */}
            <div className="min-w-0">
              <div className="flex h-[340px] items-start justify-center rounded-[18px] bg-wine-deep pt-8">
                <div
                  className="w-[230px] -rotate-2 bg-[#fbf7f0] px-5 pb-8 pt-5 font-mono text-[13px] leading-snug text-night shadow-[0_18px_30px_-12px_rgba(0,0,0,0.6)]"
                  style={{ clipPath: ticketEdge }}
                  aria-hidden="true"
                >
                  <p className="text-center">D&D craft</p>
                  <div className="my-3 border-t border-dashed border-night/40" />
                  <p className="font-display text-[26px] leading-none">{t.table.ticket.name}</p>
                  <p className="mt-1 italic text-night/70">{t.table.ticket.kind}</p>
                  <div className="my-3 border-t border-dashed border-night/40" />
                  {t.table.ticket.rows.map(([k, v]) => (
                    <p key={k} className="flex justify-between gap-2">
                      <span>{k}</span>
                      <span className="font-bold">{v}</span>
                    </p>
                  ))}
                  <div className="my-3 border-t border-dashed border-night/40" />
                  <p className="text-center text-night/60">{t.table.ticket.foot}</p>
                </div>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold">{t.table.objects[0].title}</h3>
              <p className="mt-2 text-bone/75">{t.table.objects[0].text}</p>
            </div>

            {/* MIDI pads */}
            <div className="min-w-0">
              <div className="flex h-[340px] items-center justify-center rounded-[18px] bg-wine-deep px-5">
                <div
                  className="w-full max-w-[290px] rounded-2xl bg-[#141016] p-4 shadow-[0_18px_30px_-12px_rgba(0,0,0,0.6)]"
                  aria-hidden="true"
                >
                  <div className="mb-4 flex justify-between px-1">
                    {[0, 1, 2, 3].map((k) => (
                      <span key={k} className="relative h-8 w-8 rounded-full bg-[#2b2430] ring-1 ring-white/10">
                        <span
                          className="absolute left-1/2 top-1 h-3 w-0.5 -translate-x-1/2 rounded bg-bone/70"
                          style={{ transform: `translateX(-50%) rotate(${[-40, 20, 60, -10][k]}deg)`, transformOrigin: "50% 12px" }}
                        />
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {t.table.pads.map((pad, i) => (
                      <span
                        key={pad}
                        className={`flex aspect-square items-end rounded-lg p-1.5 text-[13px] font-medium leading-none ${
                          litPads[i] ?? "bg-[#2b2430] text-bone/70"
                        }`}
                      >
                        <span className="truncate">{pad}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold">{t.table.objects[1].title}</h3>
              <p className="mt-2 text-bone/75">{t.table.objects[1].text}</p>
            </div>

            {/* Lights */}
            <div className="min-w-0">
              <div
                className="relative flex h-[340px] flex-col items-center justify-end overflow-hidden rounded-[18px] bg-wine-deep pb-8"
                style={{
                  backgroundImage:
                    "radial-gradient(120% 75% at 50% 0%, rgba(255,140,80,0.55), rgba(78,18,27,0) 70%)",
                }}
                aria-hidden="true"
              >
                <div className="absolute left-6 right-6 top-6 flex justify-between rounded-full bg-[#141016] px-3 py-2">
                  {ledColors.map((c, i) => (
                    <span
                      key={i}
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: c, boxShadow: `0 0 10px 2px ${c}` }}
                    />
                  ))}
                </div>
                <GiCandleLight className="h-24 w-24 text-bone/90" />
                <span className="mt-4 rounded-full bg-night px-4 py-1.5 text-sm font-medium">
                  WLED · {t.table.light}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold">{t.table.objects[2].title}</h3>
              <p className="mt-2 text-bone/75">{t.table.objects[2].text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiz */}
      <section className="bg-bone px-[max(5vw,16px)] py-16 text-night lg:py-24">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.06]">
              {t.quiz.title}
            </h2>
            <p className="mt-5 max-w-[34rem] text-night/75">{t.quiz.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/character-quiz"
                className="inline-flex h-12 items-center rounded-full bg-wine px-6 text-[17px] font-bold text-bone transition-colors hover:bg-wine-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
              >
                {t.quiz.cta}
              </Link>
              {t.quiz.note ? <span className="text-[15px] text-night/60">{t.quiz.note}</span> : null}
            </div>
          </div>

          <div
            className="min-w-0 rounded-[18px] bg-[#fbf7f0] p-6 shadow-[0_24px_50px_-24px_rgba(27,19,32,0.45)] ring-1 ring-night/10 sm:p-8"
            aria-hidden="true"
          >
            <div className="flex items-center justify-between gap-4 text-[15px] text-night/60">
              <span>{t.quiz.progress}</span>
              <span className="h-1.5 w-32 overflow-hidden rounded-full bg-night/10">
                <span className="block h-full w-[8.33%] rounded-full bg-wine" />
              </span>
            </div>
            <p className="mt-5 font-display text-[28px] leading-tight">{t.quiz.question}</p>
            <div className="mt-6 grid gap-2.5">
              {t.quiz.answers.map((answer, i) => (
                <span
                  key={answer}
                  className={`flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-2.5 ${
                    i === 1
                      ? "border-wine bg-wine/5 font-bold text-wine"
                      : "border-night/15 text-night/80"
                  }`}
                >
                  {answer}
                  {i === 1 ? (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-wine text-sm text-bone">
                      ✓
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="relative overflow-hidden px-[max(5vw,16px)] py-20 lg:py-28">
        <GiDoubleDragon
          className="pointer-events-none absolute -right-16 top-1/2 h-[420px] w-[420px] -translate-y-1/2 text-wine/60 lg:right-[4vw]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1240px]">
          <div className="max-w-[40rem]">
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.25rem)] font-semibold leading-[1.04]">
              {t.cta.title}
            </h2>
            <p className="mt-5 text-lg text-bone/80">{t.cta.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryButton href={loginUrl}>{t.cta.signIn}</PrimaryButton>
              <a
                href={loginUrl}
                className="inline-flex h-12 items-center rounded-full border border-bone/30 px-6 text-[17px] font-medium transition-colors hover:border-bone hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember"
              >
                {t.cta.signUp}
              </a>
              <a
                href="https://github.com/AlexisAnzieu/donjon-dragon"
                target="_blank"
                rel="noopener"
                className="inline-flex h-12 items-center gap-2 px-2 text-[15px] text-bone/70 underline-offset-4 hover:text-bone hover:underline"
              >
                <FaGithub className="h-5 w-5" aria-hidden="true" />
                {t.cta.source}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-bone/10">
        <Footer lang={lang} variant="landing" />
      </div>
    </div>
  );
}
