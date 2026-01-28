import React from 'react';
import { portfolioData } from '../data/portfolio-data';

const Experience = () => {
    const experience = portfolioData.experience;

    return (
        <div
            id="experience"
            // Gradient adjusted: Black (from Projects) -> Gray-800
            className="w-full min-h-screen bg-gradient-to-b from-black to-gray-800 text-white py-20"
        >
            <div className="max-w-screen-lg p-4 mx-auto flex flex-col w-full">
                <div>
                    <p className="text-4xl font-bold border-b-4 border-gray-500 p-2 inline">
                        Experience
                    </p>
                    <p className="py-6">My professional journey</p>
                </div>

                <div className="w-full flex flex-col gap-8">
                    {experience.map(({ id, role, company, period, description }) => (
                        <div key={id} className="shadow-md shadow-gray-600 rounded-lg p-6 bg-gray-900 duration-200 hover:scale-[1.02]">
                            <div className="flex flex-col md:flex-row justify-between items-center mb-4">
                                <h3 className="text-2xl font-bold text-cyan-500">{role}</h3>
                                <span className="text-gray-400 font-medium">{period}</span>
                            </div>
                            <h4 className="text-xl font-semibold mb-2">{company}</h4>
                            <p className="text-gray-300">{description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Experience;
