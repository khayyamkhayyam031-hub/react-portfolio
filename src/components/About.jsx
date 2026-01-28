import React from 'react';
import { portfolioData } from '../data/portfolio-data';

const About = () => {
    return (
        <div
            id="about"
            className="w-full min-h-screen bg-gradient-to-b from-gray-800 to-black text-white py-20"
        >
            <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full">
                <div className="pb-8">
                    <p className="text-4xl font-bold inline border-b-4 border-gray-500">
                        About
                    </p>
                </div>

                <p className="text-xl mt-20">
                    {portfolioData.bio}
                </p>

                <br />

                <p className="text-xl">
                    I have experience in building responsive web applications and ensuring a seamless user experience.
                    I love to create products that are not only functional but also visually appealing.
                    Feel free to check out my resume below.
                </p>

                <div className="mt-10">
                    <a href="/resume.pdf" download={true} className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 my-8 mx-auto flex items-center rounded-md hover:scale-110 duration-300 w-fit">
                        Download Resume
                    </a>
                </div>
            </div>
        </div>
    );
};

export default About;
