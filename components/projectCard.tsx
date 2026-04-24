import Link from "next/link";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ProjectCard({ project }: any) {
    return (
        <div className="border p-4 sm:p-5 rounded-lg hover:shadow-sm transition">
            <h3 className="font-semibold text-base sm:text-lg">
                {project.title}
            </h3>

            <p className="text-xs sm:text-sm text-gray-600 mt-2">
                {project.description}
            </p>

            <p className="text-xs mt-2 text-gray-500">
                {project.tech.join(", ")}
            </p>

            <div className="mt-3 flex gap-4 flex-wrap text-xs sm:text-sm">
                <Link href={`/projects/${project.slug}`} className="underline">
                    Case Study →
                </Link>

                {project.type === "live" && project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" className="underline">
                        Live →
                    </a>
                )}

                {project.type === "private" && (
                    <span className="text-gray-400">Private</span>
                )}
            </div>
        </div>
    );
}