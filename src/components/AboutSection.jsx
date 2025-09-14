import { motion, useAnimation } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { FloatingBlob } from "./FloatingBlob";
import GallerySlider from "./GallerySlider";

function AboutSection() {

    // Typewriter in-view
    const controls = useAnimation();
    const { ref, inView } = useInView({ triggerOnce: false });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [inView, controls]);

    // Slider autoplay
    const [isPaused, setIsPaused] = useState(false);

    return (
        <section id="about" className="relative w-full py-20 bg-gradient-to-tr from-pink-900 via-black to-red-900 text-white overflow-hidden">

            <FloatingBlob className="top-20 right-20 opacity-30" delay={2} />

            <div ref={ref} className="text-center mb-12 flex items-center justify-center">
                {inView && (
                    <h2 className="text-4xl md:text-5xl font-bold text-pink-400 inline-block">
                        <Typewriter
                            words={["About Sakshi Beauty Parlour"]}
                            typeSpeed={100}
                            delaySpeed={1000}
                        />
                    </h2>
                )}
                <span className="animate-pulse text-4xl md:text-5xl text-pink-500 ml-1">|</span>
            </div>

            {/* Info */}
            <div className="max-w-3xl mx-auto text-center text-lg text-gray-300 mb-16 px-4">
                <p>
                    Founded by <span className="text-pink-400 font-pacifico-regular font-semibold text-xl">Rubi Mishra</span> in 2015,
                    Sakshi Beauty Parlour has grown into a trusted name in the beauty industry.
                    With two flourishing branches and over{" "}
                    <span className="text-pink-400 font-pacifico-regular text-xl font-semibold">5000+ happy customers</span>,
                    we continue to bring elegance, confidence, and modern care to every client.
                </p>
            </div>

                <GallerySlider/>
            

        </section>
    );
}

export default AboutSection;
