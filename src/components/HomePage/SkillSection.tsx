
import { SectionHeader } from './SectionHeader';
import { DecorativeDots } from './DecorativeDots';
import newbar from "../../../public/newbar.svg"
import Image from 'next/image';

const SkillSection = () => {
    const skills = [
        {
            title: "Languages",
            items: ["TypeScript |", "JavaScript"]
        },
        {
            title: "Databases",
            items: ["MongoDB"]
        },
        {
            title: "Tools",
            items: ["VSCode |", "Figma |", "Git |", "Font Awesome"]
        },
        {
            title: "Other",
            items: ["HTML |", "CSS |", "EJS |", "SCSS |", "REST |", "JWT |", "Tailwind CSS |", "ShadCN"]
        },
        {
            title: "Frameworks",
            items: ["NextJs |", "NodeJs |", "Express.js |", "Redux ",]
        }
    ];
    return (
        <div>
            <section className="my-32">
                <SectionHeader title="skills" />
                <div className="grid md:grid-cols-2 gap-8 py-20">
                    <div className=" flex items-center justify-center relative">
                        <div className="relative w-48 h-48">
                            <div className="absolute -top-41 left-0">
                                <DecorativeDots rows={5} cols={5} />
                            </div>
                            <div>
                                <Image src={newbar} alt='new bar' width={1000} height={1000} className='absolute w-30 h-30 top-25 -left-30'></Image>
                            </div>
                            <div className="absolute -bottom-10 -right-5 border border-secondary/30 w-16 h-16" />
                            <div className="absolute right-2 -translate-y-1/2 border border-secondary/30 w-12 h-12" />
                            <div className="absolute bottom-10 left-10 border border-secondary/30 w-16 h-16" />
                            <div className="absolute top-10 left-1/2 -translate-x-1/2">
                                <DecorativeDots rows={5} cols={5} />
                            </div>
                        </div>
                    </div>
                    <div className="p-8">
                        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4">
                            {skills.map((category, index) => (
                                <div
                                    key={index}
                                    className="border border-gray-600 "
                                >
                                    <div className="border-b border-gray-600 px-4 py-2 text-white font-medium">
                                        {category.title}
                                    </div>
                                    <div className="px-4 py-3 text-gray-400 text-sm">
                                        {category.items.join(" ")}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SkillSection;