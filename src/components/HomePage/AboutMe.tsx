import React from 'react';
import { SectionHeader } from './SectionHeader';
import Image from 'next/image';
import { DecorativeDots } from './DecorativeDots';
import person2 from '../../../public/person3.png'

const AboutMe = () => {
    return (
        <div>
            {/* About Me Section */}
            <section id="about-me" className="mb-32 grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <SectionHeader title="about-me" />
                    <div className="text-gray-400 space-y-6">
                        <p>Hello, I&apos;m Arafat!</p>
                        <p>
                            I&apos;m a self-taught front-end developer based in Dhaka, Bangladesh. I can develop responsive websites
                            from scratch and raise them into modern user-friendly web experiences.
                        </p>
                        <p>
                            Transforming my creativity and knowledge into a websites has been my passion for over a year. I have
                            been helping various clients to establish their presence online. I always strive to learn about the
                            newest technologies and frameworks.
                        </p>
                        <button className="border border-[#C778DD] px-4 py-2 text-white cursor-pointer hover:bg-primary/10 transition-colors font-medium">
                            Read more -&gt;
                        </button>
                    </div>
                </div>
                <div className="relative">
                    <div className="relative z-10 w-full max-w-[350px] mx-auto">
                        <Image src={person2} alt="About" width={350} height={450} className="grayscale" />
                        <div className="absolute bottom-4 left-0 -translate-x-1/2">
                            <DecorativeDots rows={5} cols={5} />
                        </div>
                        <div className="absolute top-1/2 right-0 translate-x-1/2">
                            <DecorativeDots rows={5} cols={5} />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutMe;