import Link from "next/link";
import { projects } from "../data/projects";
import ProjectCard from "../components/projectCard";

export default function Home() {
  const featuredProjects = projects.slice(0, 4);

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* HERO */}
      <section className="space-y-5">
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-700 dark:text-white leading-tight">
          MERN Stack Engineer
          <br />
          <span className="text-gray-700 dark:text-gray-300">
            Building Scalable FinTech & Web3 Products
          </span>
        </h1>

        <p className="text-gray-600 dark:text-gray-300 max-w-2xl text-sm sm:text-base leading-relaxed">
          Software Engineer with 7+ years of experience delivering production-grade applications across FinTech, Blockchain, Event Systems, and E-commerce domains.
        </p>

        <p className="text-gray-600 dark:text-gray-300 max-w-2xl text-sm sm:text-base leading-relaxed">
          Specialized in React.js, Next.js, and TypeScript with strong backend expertise in Node.js, Express, and MongoDB.
        </p>

        {/* CTA */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <Link
            href="/projects"
            className="px-6 py-2.5 rounded-lg text-sm font-medium
            bg-gray-900 text-white hover:bg-gray-800
            dark:bg-white dark:text-black dark:hover:bg-gray-200
            transition"
          >
            View Projects
          </Link>

          <Link
            href="/contact"
            className="px-6 py-2.5 rounded-lg text-sm font-medium
            border border-gray-300 text-gray-800 hover:bg-gray-100
            dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800
            transition"
          >
            Contact Me
          </Link>
        </div>
      </section>

      {/* SKILLS */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
          Core Expertise
        </h2>

        <div className="flex flex-wrap gap-2">
          {[
            "React.js",
            "Next.js",
            "TypeScript",
            "Node.js",
            "MongoDB",
            "Formik",
            "React Query",
            "Redux Toolkit",
            "Web3",
            "Tailwind CSS",
          ].map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 text-xs rounded-full border 
              bg-gray-100 text-gray-800 border-gray-300
              dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
            Selected Work
          </h2>

          <Link
            href="/projects"
            className="text-sm font-medium text-gray-700 hover:text-black
            dark:text-gray-400 dark:hover:text-white transition"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {featuredProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </div>
  );
}