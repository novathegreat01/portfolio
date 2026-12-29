import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { FaDatabase, FaLaptopCode, FaServer } from "react-icons/fa";
import {
  SiExpress,
  SiGit,
  SiGithub,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const services = [
  {
    title: "Web Development",
    description:
      "Responsive websites and web applications built with React and Tailwind CSS.",
    Icon: FaLaptopCode,
  },
  {
    title: "Backend & APIs",
    description:
      "Server side features and API development with Node.js/Express.",
    Icon: FaServer,
  },
  {
    title: "Database Solutions",
    description:
      "Data modeling and application integration with PostgreSQL and MongoDB.",
    Icon: FaDatabase,
  },
];

const technologies = [
  { name: "React", Icon: SiReact, color: "text-[#61DAFB]" },
  { name: "TypeScript", Icon: SiTypescript, color: "text-[#3178C6]" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "text-[#06B6D4]" },
  { name: "Node.js", Icon: SiNodedotjs, color: "text-[#5FA04E]" },
  { name: "Express", Icon: SiExpress, color: "text-black" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "text-[#4169E1]" },
  { name: "MongoDB", Icon: SiMongodb, color: "text-[#47A248]" },
  { name: "Python", Icon: SiPython, color: "text-[#3776AB]" },
  { name: "Git", Icon: SiGit, color: "text-[#F05032]" },
  { name: "GitHub", Icon: SiGithub, color: "text-gray-900" },
];

function Services() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 md:px-8">
        <header className="mb-12 text-center md:mb-14">
          <h1 className="text-3xl font-bold text-black md:text-4xl">
            Services
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-gray-700">
            I build responsive websites and web applications, reliable backend services and
            practical database solutions.
          </p>
        </header>

        <section aria-label="Services I offer">
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {services.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-7"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                  <Icon className="text-2xl text-gray-800" aria-hidden="true" />
                </span>
                <h2 className="text-xl font-bold text-black">{title}</h2>
                <p className="mt-3 leading-relaxed text-gray-700">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 md:mt-20" aria-labelledby="tech-stack-heading">
          <h2
            id="tech-stack-heading"
            className="mb-6 text-center text-2xl font-bold text-black md:text-3xl"
          >
            Tech Stack
          </h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {technologies.map(({ name, Icon, color }) => (
              <li
                key={name}
                className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-sm transition-colors hover:border-gray-400 hover:bg-gray-50"
              >
                <Icon className={`text-3xl ${color}`} aria-hidden="true" />
                <span className="font-semibold text-gray-900">{name}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Services;
