import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolio-data';

const Footer = () => {
    return (
        <div className="bg-black text-white py-8">
            <div className="max-w-screen-lg mx-auto flex flex-col items-center justify-center">
                <div className="flex gap-4 mb-4">
                    <a href={portfolioData.socialLinks.linkedin} target='_blank' rel='noreferrer' className='hover:text-cyan-500 duration-300'>
                        <FaLinkedin size={30} />
                    </a>
                    <a href={portfolioData.socialLinks.github} target='_blank' rel='noreferrer' className='hover:text-cyan-500 duration-300'>
                        <FaGithub size={30} />
                    </a>
                </div>
                <p className="text-sm text-gray-500">
                    © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default Footer;
