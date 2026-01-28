import { FaGithub, FaLinkedin } from 'react-icons/fa';

export const portfolioData = {
    name: "Khayyam Abbasi",
    title: "Software Engineer & AI Enthusiast",
    bio: "I am a recent BS CS graduate from Kohsar University Murree, specializing in Machine Learning, Deep Learning, and Full Stack Development (React.js, React Native). I have a strong passion for building intelligent systems and responsive web applications.",
    email: "contact@khayyamabbasi.com", // Placeholder
    socialLinks: {
        github: "https://github.com/khayyamkhayyam031-hub",
        linkedin: "https://www.linkedin.com/in/khayyam-abbasi-035aa6361",
    },
    skills: [
        { category: "Frontend", items: ["React.js", "React Native", "Tailwind CSS", "XML"] },
        { category: "Backend & DB", items: ["Java", "Node.js", "Supabase", "SQL"] },
        { category: "AI/ML", items: ["Machine Learning", "Deep Learning", "Python"] }
    ],
    projects: [
        // Static projects as fallback/featured, typically fetching from GitHub is better
        {
            id: 1,
            title: "Portfolio Website",
            description: "My personal professional portfolio website with CV integration.",
            techStack: ["React", "Vite", "Tailwind CSS"],
            image: "https://placehold.co/600x400?text=Portfolio",
            demoLink: "#",
            repoLink: "#"
        },
        {
            id: 2,
            title: "AI/ML Project",
            description: "A machine learning project demonstrating data analysis and model training.",
            techStack: ["Python", "TensorFlow", "Pandas"],
            image: "https://placehold.co/600x400?text=AI+Project",
            demoLink: "#",
            repoLink: "#"
        },
        {
            id: 3,
            title: "Mobile App",
            description: "Cross-platform mobile application built with React Native.",
            techStack: ["React Native", "Redux"],
            image: "https://placehold.co/600x400?text=Mobile+App",
            demoLink: "#",
            repoLink: "#"
        }
    ],
    experience: [
        {
            id: 1,
            role: "BS Computer Science",
            company: "Kohsar University Murree",
            period: "Graduated Recently",
            description: "Completed Bachelor of Science in Computer Science with a focus on AI and Web Technologies."
        }
    ]
};
