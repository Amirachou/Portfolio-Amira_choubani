import React from "react";

interface Tag {
  name: string;
  color: string;
}

interface ProjectProps {
  index: number;
  name: string;
  description: string;
  tags: Tag[];
  image: string;
  sourceCodeLink: string;
}

export const ProjectCard: React.FC<ProjectProps> = ({
  name,
  description,
  tags,
  image,
  sourceCodeLink,
}) => {
  return (
    <article className="w-full rounded-2xl border border-white/10 bg-[#151030] p-5 text-left shadow-card sm:w-[360px]">
      <div className="relative h-[220px] w-full overflow-hidden rounded-xl bg-[#211b3b]">
        <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
        <a
          href={sourceCodeLink}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${name} source code`}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-lg font-bold text-white transition hover:bg-purple-600"
        >
          {"</>"}
        </a>
      </div>
      <div className="mt-5">
        <h3 className="text-xl font-bold text-white">{name}</h3>
        <p className="mt-2 text-sm leading-6 text-secondary">{description}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag.name} className={`text-xs ${tag.color}`}>#{tag.name}</span>
        ))}
      </div>
    </article>
  );
};