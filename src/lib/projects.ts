import projectsData from '@/data/projects.json';

export const PROJECT_CATEGORIES = [
    'Business & System Analysis',
    'Software Development',
    'Data & AI',
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectItem {
    slug: string;
    title: string;
    subtitle?: string;
    categories: string[];
    description: string;
    stack: string[];
    github?: string;
    live?: string;
    year: string;
    image: string;
    gallery?: string[];
}

export const projects: ProjectItem[] = projectsData;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
    return projects.find((project) => project.slug === slug);
}

export function getProjectGallery(project: ProjectItem): string[] {
    if (project.gallery && project.gallery.length > 0) {
        return project.gallery;
    }
    const fallback = project.image || '/assets/projects/sad.png';
    return [fallback, fallback, fallback, fallback];
}
