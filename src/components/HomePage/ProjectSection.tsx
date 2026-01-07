/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from 'next/image';
import { SectionHeader } from './SectionHeader';
import Link from 'next/link';

const ProjectSection = () => {
    return (
        <section id="works" className="mb-32 mt-6">
            <div className="flex justify-between items-end mb-12">
                <SectionHeader title="projects" className="mb-0 flex-grow" />
                <a href="#" className="text-secondary hover:text-foreground transition-colors whitespace-nowrap">
                    View all ~~&gt;
                </a>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                    // {
                    //     title: "Cleanbubble",
                    //     desc: "A full-stack web app for booking and managing cleaning services across residential, commercial,and industrial sectors.Designed for users to easily schedule cleanings, make secure payments.",
                    //     tags: "NextJs | ShadCn | Redux | TypeScript | NodeJs | Express | MongoDB",
                    //     img: "https://i.ibb.co.com/M55PsvGK/Screenshot-2026-01-06-110054.png",
                    //     url: "https://moemin-frontend-nextjs.vercel.app",
                    //     git: "https://github.com/arafat717/cleanbubble-frontend"
                    // },
                    {
                        title: "CREATIVELAVZ",
                        desc: "Unlock your creative potential with our comprehensive courses, expert mentorship, and industry-leading resources designed to accelerate your growth journey.",
                        tags: "NextJs | Tailwind Css | Redux | TypeScript | NodeJs | Express | MongoDB",
                        img: "https://i.ibb.co.com/fVDkxy7Z/Screenshot-2026-01-06-111918.png",
                        url: "https://olan-web.vercel.app",
                        git: ""
                    },
                    {
                        title: "LuxeWear",
                        desc: "A modern clothing and fashion eCommerce platform using the MERN stack, featuring role-baseddashboards, JWT and Firebase authentication, and Stripe payment integration.",
                        tags: "NextJs | Tailwind Css | Redux | TypeScript | NodeJs | Express | MongoDB",
                        img: "https://i.ibb.co.com/LjFBdgC/Screenshot-2026-01-06-111755.png",
                        url: "https://luxe-wear.web.app",
                        git: "https://github.com/arafat717/luxewear-client"
                    },

                ].map((project: any, i: any) => (
                    <div key={i} className="border border-secondary/30">
                        <div className="h-48 bg-secondary/10 relative overflow-hidden">
                            <Image
                                src={project.img || "/placeholder.svg"}
                                alt={project.title}
                                fill
                                className="object-cover opacity-80"
                            />
                        </div>
                        <div className="p-2 border-y border-secondary/30 text-gray-300 text-sm">{project.tags}</div>
                        <div className="p-4">
                            <h3 className="text-2xl font-medium mb-2">{project.title}</h3>
                            <p className="text-gray-300 mb-4">{project.desc}</p>
                            <div className="flex gap-4">
                                <Link href={project?.url} target="_blank"> <button className="border cursor-pointer border-primary px-4 py-1 hover:bg-primary/10 transition-colors">
                                    Live &lt;~&gt;
                                </button></Link>
                                <Link href={project?.git} target="_blank"> <button className="border cursor-pointer border-secondary/30 px-4 py-1 hover:bg-secondary/10 transition-colors">
                                    Code &gt;=
                                </button></Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProjectSection;