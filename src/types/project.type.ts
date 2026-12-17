
type ProjectType = {
    name: string;
    tags: string[];
    description: string;
    image: string;
    url?: string;
    featured?: boolean;
    category?: string;
    highlights?: string[];
    imageAlt?: string;
    insetImage?: string;
    insetImageAlt?: string;
    insetAspect?: "landscape" | "portrait";
};

export type {
    ProjectType
};
