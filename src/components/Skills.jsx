import React from 'react';
import { portfolioData } from '../data/portfolio-data';

const Skills = () => {

    const skills = portfolioData.skills;

    return (
        <div
            id="skills"
            // Black -> Gray-800
            className="w-full min-h-screen bg-gradient-to-b from-black to-gray-800 text-white py-20"
        >
            <div className="max-w-screen-lg p-4 mx-auto flex flex-col w-full">
                <div>
                    <p className="text-4xl font-bold border-b-4 border-gray-500 p-2 inline">
                        Skills
                    </p>
                    <p className="py-6">These are the technologies I've worked with</p>
                </div>

                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8 px-12 sm:px-0">
                    {skills.map((category, index) => (
                        <div key={index} className="shadow-md shadow-orange-500 rounded-lg p-4 hover:scale-105 duration-500">
                            <h3 className="text-2xl font-bold mb-4 text-center">{category.category}</h3>
                            <ul className="flex flex-col items-center">
                                {category.items.map((item, idx) => (
                                    <li key={idx} className="capitalizemy-1 text-gray-300">{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Skills;
