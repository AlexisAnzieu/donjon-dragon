import { FaGithub } from "react-icons/fa";

const text = {
  fr: {
    rights: "Tous droits réservés.",
    legal:
      "Non affilié à Wizards of the Coast. D&D et Donjons & Dragons sont des marques déposées de Wizards of the Coast LLC.",
    initiative: "Initiative h2t.club",
    source: "Code source sur GitHub",
  },
  en: {
    rights: "All rights reserved.",
    legal:
      "Not affiliated with Wizards of the Coast. D&D and Dungeons & Dragons are trademarks of Wizards of the Coast LLC.",
    initiative: "An h2t.club initiative",
    source: "Source code on GitHub",
  },
};

export default function DnDNavigation({
  lang = "fr",
  variant = "default",
}: {
  lang?: "fr" | "en";
  variant?: "default" | "landing";
} = {}) {
  const t = text[lang];
  const landing = variant === "landing";

  return (
    <footer
      className={
        landing
          ? "bg-night py-10 font-body text-bone/80"
          : "bg-gray-800 text-white py-8"
      }
    >
      <div className="container mx-auto px-4 text-center">
        <p>
          &copy; {new Date().getFullYear()} Index D&D. {t.rights}
        </p>
        <p
          className={`mt-2 text-sm ${landing ? "text-bone/60" : "text-gray-400"}`}
        >
          {t.legal}
        </p>
        <p className="mt-3 flex items-center justify-center gap-4 text-sm">
          <a
            href="https://www.h2t.club"
            target="_blank"
            rel="noopener"
            className="underline hover:text-gray-300"
          >
            {t.initiative}
          </a>
          <a
            href="https://github.com/AlexisAnzieu/donjon-dragon"
            target="_blank"
            rel="noopener"
            aria-label={t.source}
            className="flex h-11 w-11 items-center justify-center hover:text-gray-300"
          >
            <FaGithub size={20} aria-hidden="true" />
          </a>
        </p>
      </div>
    </footer>
  );
}
