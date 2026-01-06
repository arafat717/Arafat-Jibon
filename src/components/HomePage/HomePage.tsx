'use client'
import { Github, Twitter, Linkedin } from "lucide-react"
import Navbar from "../Shared/Navbar"
import HeroSection from "./HeroSection"
import { useState } from "react"
import ProjectSection from "./ProjectSection"
import SkillSection from "./SkillSection"
import AboutMe from "./AboutMe"
import ContactMe from "./ContactMe"
import Footer from "./Footer"

export default function PortfolioPage() {
    const [content, setContent] = useState("");
    console.log(content)
    return (
        <div className="min-h-screen bg-[#282C33] text-white selection:bg-primary/30">
            {/* Sidebar Navigation */}
            <div className="fixed left-4 top-0 h-full hidden lg:flex flex-col items-center gap-4 z-50">
                <div className="w-[1px] h-32 bg-secondary/50" />
                <a href="https://github.com/arafat717" className="text-secondary hover:text-[#C778DD] transition-colors">
                    <Github size={24} />
                </a>
                <a href="https://twitter.com" className="text-secondary hover:text-[#C778DD] transition-colors">
                    <Twitter size={24} />
                </a>
                <a href="https://linkedin.com" className="text-secondary hover:text-[#C778DD] transition-colors">
                    <Linkedin size={24} />
                </a>
            </div>

            <div className="max-w-6xl mx-auto px-6 ">
                {/* Header */}
                <Navbar></Navbar>

                <HeroSection></HeroSection>

                {/* Quote Section */}
                <section className="mb-32 flex justify-center">
                    <div className="relative group">
                        <div className="border border-secondary/30 p-8 max-w-4xl text-xl font-medium relative">
                            <span className="absolute -top-6 left-4 bg-inherit px-2 text-6xl text-white font-serif">
                                &ldquo;
                            </span>
                            With great power comes great electricity bill

                            <span className="absolute -bottom-11 right-4 bg-inherit px-2 text-6xl text-white font-serif">
                                &rdquo;
                            </span>
                        </div>
                        <div className="border border-secondary/30 border-t-0 p-4 absolute -bottom-16 right-0 text-lg">
                            - Dr. Who
                        </div>
                    </div>
                </section>

                {/* Projects Section */}
                <ProjectSection />

                {/* Skills Section */}
                <SkillSection />

                {/* About Me Section */}
                <AboutMe></AboutMe>

                {/* Contacts Section */}
                <ContactMe />

                {/* Footer */}
                <Footer></Footer>
            </div>
        </div>
    )
}
