import { projects } from "../../data/projects";
import ProjectCard from "../../components/projectCard";

export default function Projects() {
    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-8">
                Case Studies
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {projects.map((p) => (
                    <ProjectCard key={p.slug} project={p} />
                ))}
            </div>
        </div>
    );
}