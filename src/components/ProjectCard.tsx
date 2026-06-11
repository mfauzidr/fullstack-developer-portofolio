type ProjectCardProps = {
  projectName: string;
  image: string;
  tech: string[];
  desc: string;
  link: string;
};

const ProjectCard = ({ projectName, image, tech, desc, link }: ProjectCardProps) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="block rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-sky-50 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="overflow-hidden rounded-2xl bg-slate-900/5">
        <img src={image} alt={projectName} className="h-48 w-full object-cover" />
      </div>
      <div className="mt-5">
        <h3 className="text-2xl font-bold text-main mb-3">{projectName}</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item) => (
            <span
              key={item}
              className="text-xs bg-sky-100 text-sky-700 py-1 px-2 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>
        <p className="text-gray-600 mb-5">{desc}</p>
        <span className="inline-flex items-center rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
          View Project
        </span>
      </div>
    </a>
  );
};

export default ProjectCard;
