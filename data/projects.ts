export const projects = [
    {
        slug: "webtoolkit",
        title: "WebToolkit Platform",
        description:
            "Production-grade multi-tool platform providing utilities like JSON formatter, QR generator, password generator, and encoding tools with strong SEO and performance optimization.",

        tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "SEO"],

        role: "Independently developed the entire platform (architecture, UI, performance, SEO, deployment)",

        type: "live",
        liveUrl: "https://webtoolkit-tau.vercel.app",

        features: [
            "Built scalable multi-tool architecture using Next.js App Router",
            "Implemented dynamic routing for tools",
            "Optimized SEO (metadata, sitemap, indexing)",
            "Improved performance and Lighthouse scores",
            "Designed fully responsive UI",
        ],

        images: [
            "/projects/home-page-image.png",
            "/projects/json-image.png",
            "/projects/qr-image.png",
            "/projects/password-image.png",
        ],
    },

    // ✅ CURRENT COMPANY PROJECTS

    {
        slug: "lexim",
        title: "Lexim Trading Platform (Web3)",
        description:
            "Blockchain-based trading platform with wallet integration and real-time transaction handling.",

        tech: ["React.js", "TypeScript", "Wagmi", "MetaMask", "Web3"],

        role: "Frontend development with Web3 integrations",

        type: "private",

        features: [
            "Integrated MetaMask wallet",
            "Handled blockchain transactions",
            "Built responsive trading UI",
            "Managed real-time state updates",
        ],
        images: [
            "/projects/lexim1.png",
            "/projects/lexim2.png",
            "/projects/lexim3.png",
            "/projects/lexim4.png",
        ],
    },

    // ✅ PREVIOUS COMPANY PROJECTS
    {
        slug: "event-system",
        title: "Event Management System",
        description:
            "Full-featured event management platform with booking, user interaction, and analytics.",

        tech: ["React.js", "Next.js", "Redux Toolkit", "MUI"],

        role: "Frontend developer focusing on UI performance and user experience",
        type: "live",
        liveUrl: "https://taptic-master-test.azurewebsites.net/",
        images: [
            "/projects/taptic1.png",
            "/projects/taptic2.png",
            "/projects/taptic3.png",
            "/projects/taptic4.png",
        ],
        features: [
            "Converted Figma designs into UI",
            "Integrated APIs for event data",
            "Optimized UI performance",
            "Improved UX for booking flows",
        ],
    },



    // ✅ GENESIS LAB PROJECTS
    {
        slug: "bosagora",
        title: "Bosagora Blockchain Platform",
        description:
            "Blockchain ecosystem including wallet, explorer, and admin panel.",

        tech: ["React.js", "Redux", "GraphQL", "MUI"],

        role: "Frontend developer working on blockchain interfaces",

        type: "private",

        features: [
            "Built blockchain wallet UI",
            "Developed explorer dashboards",
            "Integrated GraphQL APIs",
            "Handled real-time blockchain data",
        ],
    },

    {
        slug: "cashero",
        title: "Cashero (FinTech Platform)",
        description:
            "Financial platform enabling digital transactions and account management.",

        tech: ["React.js", "Redux", "Node.js"],

        role: "Frontend developer",

        type: "private",

        features: [
            "Developed financial dashboards",
            "Integrated secure APIs",
            "Handled transaction flows",
        ],
    },

    {
        slug: "dafrixchange",
        title: "Dafrixchange (Financial Exchange)",
        description:
            "Digital asset exchange platform for handling trading and financial operations.",

        tech: ["React.js", "Redux", "GraphQL"],

        role: "Frontend developer",

        type: "private",

        features: [
            "Built trading UI components",
            "Integrated exchange APIs",
            "Handled dynamic data rendering",
        ],
    },

    {
        slug: "erocery",
        title: "Erocery (E-commerce Platform)",
        description:
            "Full-featured e-commerce platform with product listings, cart, and checkout.",

        tech: ["React.js", "Redux", "Node.js"],

        role: "Frontend developer",

        type: "private",

        features: [
            "Built product listing pages",
            "Implemented cart system",
            "Integrated payment workflows",
        ],
    },

    // ✅ EARLY CAREER
    {
        slug: "eezup",
        title: "Eezup Platform",
        description:
            "Web platform developed as a full-stack solution during early career phase.",

        tech: ["React.js", "Node.js", "MongoDB"],

        role: "Handled both frontend and backend development",

        type: "private",

        features: [
            "Developed REST APIs using Express",
            "Built SPA using React + Redux",
            "Designed database schema",
        ],
    },
];