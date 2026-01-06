import Image from 'next/image';
import { DecorativeDots } from './DecorativeDots';
import selfImg from "../../../public/personImg2.png";
import newbar from "../../../public/newbar.svg"

const HeroSection = () => {
    return (
        <div id="home">
            {/* Hero Section */}
            <section className="grid lg:grid-cols-2 gap-12 items-center mb-32 relative">
                <div>
                    <h1 className="text-3xl lg:text-5xl font-semibold leading-tight mb-8">
                        I am a <span className="text-[#C778DD]">Front-end Developer</span>
                    </h1>
                    <p className="text-secondary mb-8 max-w-md">
                        I crafts responsive websites where technologies meet creativity
                    </p>
                    <button className="border border-[#C778DD] text-white cursor-pointer px-4 py-2 hover:bg-primary/10 transition-colors font-medium">
                        Contact me !!
                    </button>
                </div>
                <div className="relative">
                    <div className="relative z-10 w-full ml-auto">
                        <Image
                            src={selfImg}
                            alt="Profile"
                            width={1000}
                            height={1000}
                            className="grayscale w-[440px] md:h-[460px] h-[400px] hover:grayscale-0 transition-all duration-500 z-50"
                        />
                        <div>
                            <Image src={newbar} alt='new bar' width={1000} height={1000} className='absolute w-50 h-50 -z-10 top-20'></Image>
                        </div>
                        <div className="absolute top-1/4 right-0 translate-x-1/4">
                            <DecorativeDots rows={5} cols={5} />
                        </div>
                    </div>
                    <div className="md:mt-8 absolute md:-bottom-12 md:right-18 border border-secondary/30 p-2 px-6 flex items-center gap-3 max-w-fit ml-auto mr-[10%]">
                        <div className="w-4 h-4 bg-[#C778DD]" />
                        <span className="text-secondary text-xl flex">
                            <span>Currently</span> <span className='px-2'>working</span> on <span className="font-medium text-white px-3">Portfolio</span>
                        </span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HeroSection;