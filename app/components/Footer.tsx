import { FaGithub } from "react-icons/fa";

export default function DnDNavigation() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <p>
          &copy; {new Date().getFullYear()} Index D&D. Tous droits réservés.
        </p>
        <p className="mt-2 text-sm text-gray-400">
          Non affilié à Wizards of the Coast. D&D et Donjons & Dragons sont des
          marques déposées de Wizards of the Coast LLC.
        </p>
        <p className="mt-3 flex items-center justify-center gap-4 text-sm">
          <a
            href="https://www.h2t.club"
            target="_blank"
            rel="noopener"
            className="underline hover:text-gray-300"
          >
            Initiative h2t.club
          </a>
          <a
            href="https://github.com/AlexisAnzieu/donjon-dragon"
            target="_blank"
            rel="noopener"
            aria-label="Code source sur GitHub"
            className="hover:text-gray-300"
          >
            <FaGithub size={20} aria-hidden="true" />
          </a>
        </p>
      </div>
    </footer>
  );
}
