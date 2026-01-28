import React, { useEffect, useState } from 'react';

const Projects = () => {
    // Specific images for featured projects
    const projectImages = {
        'PlantifyAI': 'https://plus.unsplash.com/premium_photo-1675827055694-010aef2cf08f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        'ChatApp-JavaXML': 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        'skin-cancer-detector-dl': 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        'Skin Cancer Detector': 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60'
    };

    // Define fallback data
    const fallbackProjects = [
        {
            id: 1,
            title: "PlantifyAI",
            description: "Final Year Project: AI-based plant disease detection using React Native and Python.",
            techStack: ["React Native", "Python"],
            image: projectImages['PlantifyAI'],
            demoLink: "https://github.com/khayyam-2/PlantifyAI",
            repoLink: "https://github.com/khayyam-2/PlantifyAI"
        },
        {
            id: 2,
            title: "ChatApp-JavaXML",
            description: "Android chat application built with Java and XML.",
            techStack: ["Java", "XML"],
            image: projectImages['ChatApp-JavaXML'],
            demoLink: "https://github.com/khayyam-2/ChatApp-JavaXML",
            repoLink: "https://github.com/khayyam-2/ChatApp-JavaXML"
        },
        {
            id: 3,
            title: "Skin Cancer Detector",
            description: "Deep learning model for detecting skin cancer using Python.",
            techStack: ["Python", "Deep Learning"],
            image: projectImages['skin-cancer-detector-dl'],
            demoLink: "https://github.com/khayyam-2/skin-cancer-detector-dl",
            repoLink: "https://github.com/khayyam-2/skin-cancer-detector-dl"
        }
    ];

    const [projects, setProjects] = useState(fallbackProjects);
    const [loading, setLoading] = useState(true);

    const featuredProjectNames = [
        'PlantifyAI',
        'ChatApp-JavaXML',
        'skin-cancer-detector-dl'
    ];

    useEffect(() => {
        const githubUsername = 'khayyam-2';

        fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`)
            .then(response => {
                if (response.status === 403) throw new Error('GitHub API rate limit exceeded.');
                if (!response.ok) throw new Error('Failed to fetch from GitHub');
                return response.json();
            })
            .then(data => {
                const transformedProjects = data.map(repo => {
                    const customImage = projectImages[repo.name];
                    const image = customImage || `https://opengraph.githubassets.com/1/${repo.full_name}`;

                    return {
                        id: repo.id,
                        title: repo.name,
                        description: repo.description || "No description available.",
                        techStack: [repo.language || "Code"],
                        image: image,
                        demoLink: repo.homepage || repo.html_url,
                        repoLink: repo.html_url
                    };
                });

                const featured = transformedProjects.filter(p => featuredProjectNames.includes(p.title));
                const others = transformedProjects.filter(p => !featuredProjectNames.includes(p.title)).slice(0, 6);

                const finalProjects = [...featured, ...others];

                if (finalProjects.length > 0) {
                    setProjects(finalProjects);
                } else {
                    console.log("No projects found/filtered from GitHub, using fallback.");
                }
                setLoading(false);
            })
            .catch(error => {
                if (error.message.includes('rate limit')) {
                    console.warn("GitHub Rate Limit hit: Showing local fallback data.");
                } else {
                    console.error("Error fetching GitHub projects:", error);
                }
                setLoading(false);
            });
    }, []);

    return (
        <div
            id="projects"
            className="w-full min-h-screen bg-gradient-to-b from-gray-800 to-black text-white py-20"
        >
            <div className="max-w-screen-lg p-4 mx-auto flex flex-col w-full">
                <div className="pb-8">
                    <p className="text-4xl font-bold inline border-b-4 border-gray-500">
                        Projects
                    </p>
                    <p className="py-6">Check out some of my work {loading && "(Syncing with GitHub...)"}</p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-12 sm:px-0">
                    {projects.map(({ id, image, demoLink, repoLink, title, description }) => (
                        <div key={id} className="shadow-md shadow-gray-600 rounded-lg duration-200 hover:scale-105 flex flex-col">
                            <img
                                src={image}
                                alt={title}
                                className="rounded-t-md duration-200 w-full h-48 object-cover"
                            />
                            <div className="p-4 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-center mb-2 capitalize">{title.replace(/-/g, ' ')}</h3>
                                <p className="text-sm text-gray-400 mb-4 flex-grow line-clamp-3">{description}</p>
                                <div className="flex items-center justify-center mt-auto">
                                    <button className="w-1/2 px-6 py-3 m-4 duration-200 hover:scale-105 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-md">
                                        <a href={demoLink} target="_blank" rel="noreferrer">Demo</a>
                                    </button>
                                    <button className="w-1/2 px-6 py-3 m-4 duration-200 hover:scale-105 bg-gray-700 rounded-md">
                                        <a href={repoLink} target="_blank" rel="noreferrer">Code</a>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
