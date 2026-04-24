import { projects } from "../../../data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";

type Props = {
    params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;

    const project = projects.find((p) => p.slug === slug);

    if (!project) return notFound();

    return (
        <div className="max-w-5xl mx-auto py-10 px-4">
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                {project.title}
            </h1>

            {/* Project Type Badge */}
            <span
                className={`inline-block mt-3 text-xs px-3 py-1 rounded-full font-medium
        ${project.type === "live"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                    }`}
            >
                {project.type === "live"
                    ? "Live Production Project"
                    : "Confidential Enterprise Project"}
            </span>

            {/* Description */}
            <p className="mt-5 text-gray-600 dark:text-gray-300 leading-relaxed">
                {project.description}
            </p>

            {/* Tech Stack */}
            {project.tech && (
                <div className="mt-6">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                        Tech Stack
                    </h3>

                    <div className="flex flex-wrap gap-2 mt-3">
                        {project.tech.map((tech: string) => (
                            <span
                                key={tech}
                                className="px-3 py-1 text-xs rounded-full border 
                bg-gray-100 text-gray-800 border-gray-300
                dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Role */}
            {project.role && (
                <div className="mt-6">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                        My Role
                    </h3>

                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                        {project.role}
                    </p>
                </div>
            )}

            {/* Live Link */}
            {project.type === "live" && project.liveUrl && (
                <div className="mt-6">
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-5 py-2 rounded-lg text-sm font-medium
            bg-black text-white hover:opacity-90
            dark:bg-white dark:text-black"
                    >
                        🚀 View Live Project
                    </a>
                </div>
            )}

            {/* Key Contributions */}
            {project.features && (
                <div className="mt-8">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                        Key Contributions
                    </h3>

                    <ul className="list-disc ml-5 text-sm text-gray-600 dark:text-gray-300 mt-3 space-y-2">
                        {project.features.map((item: string, i: number) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Images */}
            {project.images && project.images.length > 0 && (
                <div className="mt-10 grid sm:grid-cols-2 gap-5">
                    {project.images.map((img: string, i: number) => (
                        <div
                            key={i}
                            className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800"
                        >
                            <Image
                                src={img}
                                alt={`project-image-${i}`}
                                width={900}
                                height={600}
                                className="rounded-xl hover:scale-105 transition duration-300"
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}