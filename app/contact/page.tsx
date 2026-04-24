export default function Contact() {
    return (
        <div className="max-w-3xl mx-auto py-10 px-4 space-y-8">
            {/* Heading */}
            <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                    Let’s Build Something Great
                </h1>

                <p className="text-gray-600 dark:text-gray-300 mt-3 text-sm sm:text-base leading-relaxed">
                    I’m a Senior MERN Stack Engineer with 7+ years of experience building scalable FinTech, Web3, and enterprise-grade applications.
                    Open to remote opportunities, freelance projects, and collaborations.
                </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Contact Information
                </h2>

                <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <p>
                        📧 Email:{" "}
                        <a
                            href="mailto:InayatDeveloper@gmail.com"
                            className="text-blue-600 dark:text-blue-400 underline"
                        >
                            InayatDeveloper@gmail.com
                        </a>
                    </p>

                    <p>
                        📞 Phone:{" "}
                        <a
                            href="tel:+923029049903"
                            className="text-blue-600 dark:text-blue-400 underline"
                        >
                            +92-302-9049903
                        </a>
                    </p>

                    <p>
                        📍 Location: Islamabad, Pakistan
                    </p>

                    <p>
                        💼 LinkedIn:{" "}
                        <a
                            href="https://www.linkedin.com/in/inayat-ullah-aa1b46143"
                            target="_blank"
                            className="text-blue-600 dark:text-blue-400 underline"
                        >
                            linkedin.com/in/inayat-ullah-aa1b46143
                        </a>
                    </p>

                    <p>
                        💻 GitHub:{" "}
                        <a
                            href="https://github.com/inayatDeveloper"
                            target="_blank"
                            className="text-blue-600 dark:text-blue-400 underline"
                        >
                            github.com/inayatDeveloper
                        </a>
                    </p>
                </div>
            </div>

            {/* CTA Section */}
            <div className="border rounded-xl p-6 bg-gray-50 dark:bg-gray-900 dark:border-gray-800 space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Available for Opportunities
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300">
                    I am currently open to:
                </p>

                <ul className="text-sm text-gray-600 dark:text-gray-300 list-disc ml-5 space-y-1">
                    <li>Remote Full Stack Developer roles</li>
                    <li>Remote Frontend Developer</li>
                    <li>FinTech / Web3 projects</li>
                    <li>Freelance & contract work</li>
                    <li>Long-term product development teams</li>
                </ul>
            </div>
        </div>
    );
}