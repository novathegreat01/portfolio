import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { FaLinkedin } from "react-icons/fa6";
import {
  SiGithub,
  SiInstagram,
  SiTelegram,
  SiX,
} from "react-icons/si";

const socialLinks = [
  {
    name: "GitHub",
    handle: "@novathegreat01",
    href: "https://github.com/novathegreat01",
    Icon: SiGithub,
    color: "group-hover:text-gray-900",
  },
  {
    name: "LinkedIn",
    handle: "idehenjefferson",
    href: "https://www.linkedin.com/in/idehenjefferson/",
    Icon: FaLinkedin,
    color: "group-hover:text-[#0A66C2]",
  },
  {
    name: "X",
    handle: "@novathegreat01",
    href: "https://x.com/novathegreat01",
    Icon: SiX,
    color: "group-hover:text-gray-900",
  },
  {
    name: "Telegram",
    handle: "@novathegreat01",
    href: "https://t.me/novathegreat01",
    Icon: SiTelegram,
    color: "group-hover:text-[#229ED9]",
  },
  {
    name: "Instagram",
    handle: "@n0vathegreat01",
    href: "https://instagram.com/n0vathegreat01/",
    Icon: SiInstagram,
    color: "group-hover:text-[#E4405F]",
  },
];

function Contact() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-12 md:px-8">
        <header className="mx-auto mb-10 max-w-2xl text-center mt-3 m-6">
          <p className="mb-3 text-lg font-semibold uppercase tracking-[0.2em] text-gray-500">
            Get in touch
          </p>
          <h1 className="text-3xl font-bold text-black md:text-4xl">
            Let's connect
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            Have a project idea? Find me on any of these
            platforms.
          </p>
        </header>

        <section aria-label="Social media profiles">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {socialLinks.map(({ name, handle, href, Icon, color }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${name} profile (${handle}); opens in a new tab`}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-gray-400 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-100">
                    <Icon
                      className={`text-2xl text-gray-600 transition-colors ${color}`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-gray-900">
                      {name}
                    </span>
                    <span className="block truncate text-sm text-gray-600">
                      {handle}
                    </span>
                  </span>
                  <span
                    className="ml-auto text-lg text-gray-400 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Contact;
