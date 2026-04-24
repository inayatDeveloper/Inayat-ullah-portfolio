export default function About() {
    return (
        <div className="max-w-4xl mx-auto py-10 px-4 space-y-10">
            {/* Heading */}
            <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                    About Me
                </h1>

                <p className="text-gray-600 dark:text-gray-300 mt-4 text-sm sm:text-base leading-relaxed">
                    I am a Senior Software Engineer with 7+ years of experience building scalable, high-performance web applications across FinTech, Web3, E-commerce, and enterprise systems.
                </p>

                <p className="text-gray-600 dark:text-gray-300 mt-4 text-sm sm:text-base leading-relaxed">
                    I specialize in designing modern frontend architectures using React, Next.js, and TypeScript, combined with strong backend expertise in Node.js, Express, and MongoDB. I focus on performance, scalability, and clean system design.
                </p>
            </div>

            {/* Experience Highlights */}
            <div className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
                    What I Do Best
                </h2>

                <ul className="list-disc ml-5 text-sm text-gray-600 dark:text-gray-300 space-y-2">
                    <li>Build scalable FinTech and Web3 applications with production-level architecture</li>
                    <li>Design reusable, component-based frontend systems using React & Next.js</li>
                    <li>Integrate complex APIs, authentication, and real-time data systems</li>
                    <li>Optimize performance, SEO, and scalability for large-scale applications</li>
                    <li>Develop full-stack solutions from UI to backend APIs</li>
                </ul>
            </div>

            {/* Core Skills */}
            <div className="space-y-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
                    Core Technical Skills
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                    {/* Frontend */}
                    <div className="p-5 rounded-xl border border-gray-200 dark:border-gray-800">
                        <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
                            Frontend
                        </h3>
                        <ul className="space-y-1 text-gray-600 dark:text-gray-300">
                            <li>React.js / Next.js</li>
                            <li>TypeScript</li>
                            <li>Tailwind CSS / MUI</li>
                            <li>Formik / React Query</li>
                            <li>Performance Optimization</li>
                        </ul>
                    </div>

                    {/* Backend */}
                    <div className="p-5 rounded-xl border border-gray-200 dark:border-gray-800">
                        <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
                            Backend
                        </h3>
                        <ul className="space-y-1 text-gray-600 dark:text-gray-300">
                            <li>Node.js / Express</li>
                            <li>MongoDB / Redis</li>
                            <li>REST APIs</li>
                            <li>Authentication (JWT, Security)</li>
                            <li>System Design Basics</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Closing */}
            <div className="border-t pt-6 border-gray-200 dark:border-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    I enjoy working on complex systems, solving real-world business problems, and building products that scale. I am currently open to remote opportunities, FinTech projects, and Web3 collaborations.
                </p>
            </div>
        </div>
    );
}