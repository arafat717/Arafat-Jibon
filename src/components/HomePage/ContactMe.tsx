import React from 'react';
import { SectionHeader } from './SectionHeader';
import { Linkedin, Mail } from 'lucide-react';

const ContactMe = () => {
    return (
        <section id="contacts" className="mb-32">
            <SectionHeader title="contacts" />
            <div className="grid lg:grid-cols-2 gap-12">
                <p className="text-gray-400 max-w-md">
                    Got a question, an idea, or a project you’d like to work on together?
                    I’d love to hear from you. Send me a message and let’s build something great.
                </p>
                <div className="border border-gray-500 p-4 self-start flex flex-col gap-4">
                    <div className="font-semibold mb-2">Message me here</div>
                    {/* <div className="flex items-center gap-2 text-gray-400 hover:text-foreground transition-colors">
                        <Linkedin size={20} />
                        <span>!elias#5519</span>
                    </div> */}
                    <div className="flex items-center gap-2 text-gray-400 transition-colors">
                        <Mail size={20} />
                        <span>arafatjibon38@gmail.com</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactMe;