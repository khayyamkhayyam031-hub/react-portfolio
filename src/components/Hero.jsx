import React from 'react';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio-data';
import HeroImage from '../assets/profile.jpg';

const Hero = () => {
    return (
        <div
            id="home"
            className="h-screen w-full bg-gradient-to-b from-black via-black to-gray-800"
        >
            <div className="max-w-screen-lg mx-auto flex flex-col items-center justify-center h-full px-4 md:flex-row">
                <div className="flex flex-col justify-center h-full">
                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl sm:text-7xl font-bold text-white"
                    >
                        I'm a {portfolioData.title}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-gray-500 py-4 max-w-md"
                    >
                        {portfolioData.bio}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <a
                            href="#projects"
                            className="group text-white w-fit px-6 py-3 my-2 flex items-center rounded-md bg-gradient-to-r from-cyan-500 to-blue-500 cursor-pointer"
                        >
                            Portfolio
                            <span className="group-hover:rotate-90 duration-300">
                                <MdOutlineKeyboardArrowRight size={25} className="ml-1" />
                            </span>
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className='mt-10 md:mt-0'
                >
                    <div className="w-64 h-64 md:w-96 md:h-96 rounded-2xl mx-auto overflow-hidden shadow-lg shadow-cyan-500/50">
                        <img
                            src={HeroImage}
                            alt="my profile"
                            className="rounded-2xl mx-auto w-full h-full object-cover"
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
