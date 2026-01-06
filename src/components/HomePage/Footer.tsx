import { Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="border-t border-secondary/30 pt-8 pb-12">
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex items-center gap-2 font-bold text-lg text-gray-300">
                                <span className="text-gray-300">#</span>Arafat
                            </div>
                            <div className="text-gray-400 text-sm">arafatjibon38@gmail.com</div>
                        </div>
                        <p className="text-secondary">Front-end developer</p>
                    </div>
                    <div className="lg:text-right">
                        <div className="font-semibold text-lg mb-4 text-gray-300">Media</div>
                        <div className="flex lg:justify-end gap-4 text-secondary">
                            <Link href={"https://github.com/arafat717"} target="_blank"><Github size={24} className="hover:text-[#C778DD] cursor-pointer" /></Link>

                            <Twitter size={24} className="hover:text-[#C778DD] cursor-pointer" />
                            <Linkedin size={24} className="hover:text-[#C778DD] cursor-pointer" />
                        </div>
                    </div>
                </div>
                <div className="text-center text-gray-400 text-sm">© Copyright 2022. Made by Elias</div>
            </footer>
        </div>
    );
};

export default Footer;