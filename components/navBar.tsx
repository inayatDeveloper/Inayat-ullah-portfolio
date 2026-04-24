"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const links = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Projects", href: "/projects" },
        { name: "Contact", href: "/contact" },
    ];

    const isActive = (href: string) => pathname === href;

    return (
        <nav className="border-b bg-white dark:bg-black dark:border-gray-800">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">

                {/* Logo */}
                <h1 className="font-semibold text-lg text-gray-900 dark:text-white">
                    Inayat Ullah
                </h1>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-6 text-sm">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`transition font-medium ${isActive(link.href)
                                ? "text-black dark:text-white border-b-2 border-black dark:border-white pb-1"
                                : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Button */}
                <button
                    className="md:hidden text-sm text-gray-700 dark:text-gray-300"
                    onClick={() => setOpen(!open)}
                >
                    Menu
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden border-t border-gray-200 dark:border-gray-800 px-4 py-4 flex flex-col gap-4 text-sm bg-white dark:bg-black">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className={`font-medium ${isActive(link.href)
                                ? "text-black dark:text-white"
                                : "text-gray-600 dark:text-gray-400"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
}