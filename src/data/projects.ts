type ProjectData = {
  projectName: string;
  image: string;
  tech: string[];
  desc: string;
  link: string;
};

const projects: ProjectData[] = [
  {
    projectName: "Aurora Dashboard",
    image: "https://via.placeholder.com/800x600.png?text=Aurora+Dashboard",
    tech: ["Tailwind", "React", "Charts"],
    desc: "A responsive admin dashboard with live charts, dark mode, and interactive widgets built using React and Tailwind.",
    link: "https://example.com/aurora-dashboard",
  },
  {
    projectName: "Coffee Shop App",
    image: "https://via.placeholder.com/800x600.png?text=Coffee+Shop+App",
    tech: ["Tailwind", "React", "E-commerce"],
    desc: "An e-commerce experience for a coffee shop with product browsing, shopping cart, and checkout flows.",
    link: "https://react-ts-cosho.vercel.app/",
  },
  {
    projectName: "Portfolio Builder",
    image: "https://via.placeholder.com/800x600.png?text=Portfolio+Builder",
    tech: ["Tailwind", "React", "Animations"],
    desc: "A portfolio website template with animations, project showcase, and custom theming for developers.",
    link: "https://example.com/portfolio-builder",
  },
];

export default projects;
