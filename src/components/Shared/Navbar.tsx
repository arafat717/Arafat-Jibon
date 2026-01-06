"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import self from "../../../public/headLogo.png";
import { Menu, X } from "lucide-react";

const links = [
    { name: "home", href: "#home" },
    { name: "works", href: "#works" },
    { name: "about-me", href: "#about-me" },
    { name: "contacts", href: "#contacts" },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeHash, setActiveHash] = useState("");

    // Detect active section
    useEffect(() => {
        const onHashChange = () => {
            setActiveHash(window.location.hash);
        };

        onHashChange();
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    return (
        <header className="sticky top-0 z-50 bg-[#282C33] mb-20">
            <div className="flex justify-between items-center py-6 px-4 md:px-12">
                {/* Logo */}
                <div className="flex items-center gap-2 font-bold text-xl">
                    <Image
                        src={self}
                        className="w-5 h-5"
                        width={20}
                        height={20}
                        alt="logo"
                    />
                    Arafat
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-secondary">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`font-medium flex items-center transition-colors ${activeHash === link.href
                                ? "text-[#C778DD]"
                                : "hover:text-[#C778DD]"
                                }`}
                        >
                            <span className="text-[#C778DD]">#</span>
                            {link.name}
                        </a>
                    ))}

                    {/* <select className="bg-[#282C33] text-sm outline-none cursor-pointer">
                        <option>EN</option>
                        <option>RU</option>
                    </select> */}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <nav className="md:hidden flex flex-col gap-6 px-6 pb-6 bg-[#282C33]">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className={`font-medium transition-colors ${activeHash === link.href
                                ? "text-[#C778DD]"
                                : "text-secondary hover:text-[#C778DD]"
                                }`}
                        >
                            <span className="text-[#C778DD]">#</span>
                            {link.name}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
};

export default Navbar;
