import { ProjectType } from "@/types/project.type";
import Image from "next/image";
import React from "react";

type FeaturedProjectCardPropsType = {
  project: ProjectType;
};

const FeaturedProjectCard: React.FC<FeaturedProjectCardPropsType> = ({
  project,
}) => {
  const isPortraitInset = project.insetAspect === "portrait";

  return (
    <article className="flex h-full flex-col gap-4 rounded-lg border border-white/10 bg-white/5 p-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-md border border-white/10 bg-gray-900">
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.name}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        {project.insetImage ? (
          <div
            className={`absolute bottom-3 right-3 hidden overflow-hidden rounded-md border border-white/20 bg-gray-900 shadow-lg shadow-black/40 sm:block ${
              isPortraitInset ? "w-16" : "w-28"
            }`}
          >
            <div
              className={`relative w-full ${
                isPortraitInset ? "aspect-[9/16]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={project.insetImage}
                alt={project.insetImageAlt ?? `${project.name} preview`}
                fill
                sizes={isPortraitInset ? "64px" : "112px"}
                className="object-cover"
              />
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2">
        {project.category ? (
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-destructive">
            {project.category}
          </span>
        ) : null}
        <h3 className="text-xl font-semibold leading-snug">{project.name}</h3>
        <p className="text-sm text-white/80">{project.description}</p>
        {project.highlights?.length ? (
          <ul className="mt-1 flex flex-col gap-1.5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-2 text-sm text-white/75"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-destructive"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-auto flex flex-row flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={`${project.name}-${tag}`}
            className="rounded-full bg-destructive/20 px-2 py-1 text-xs text-white"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
};

export default FeaturedProjectCard;
