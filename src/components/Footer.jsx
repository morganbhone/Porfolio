import { Link } from "react-router-dom";
import { GithubIcon, FacebookIcon, TelegramIcon } from "./ui/SocialIcons";
import { portfolioData } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/30 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-semibold text-white">{portfolioData.brand}</p>
          <p className="mt-1 text-sm text-slate-500">{portfolioData.title}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={portfolioData.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition hover:border-violet-400/40 hover:text-white"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={portfolioData.social.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition hover:border-violet-400/40 hover:text-white"
          >
            <FacebookIcon size={18} />
          </a>
          <a
            href={portfolioData.social.telegram}
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition hover:border-violet-400/40 hover:text-white"
          >
            <TelegramIcon size={18} />
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
          {portfolioData.navLinks.map((link) => (
            <Link key={link.path} to={link.path} className="hover:text-violet-300">
              {link.label}
            </Link>
          ))}
          <Link to="/contact" className="hover:text-violet-300">
            Contact
          </Link>
        </div>
      </div>

      <div className="border-t border-white/5 py-4 text-center text-xs text-slate-600">
        © {year} {portfolioData.brand}. Crafted with precision.
      </div>
    </footer>
  );
}
