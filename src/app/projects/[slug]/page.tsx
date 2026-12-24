import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectDetailClient from '@/components/projects/ProjectDetailClient';
import { getProjectBySlug, getProjectGallery, projects } from '@/lib/projects';

interface ProjectDetailPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({
    params,
}: ProjectDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        return {
            title: 'Project Not Found | Andhika Guntur',
        };
    }

    return {
        title: `${project.title} | Projects — Andhika Guntur`,
        description: project.description,
    };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const gallery = getProjectGallery(project);
    const otherProjects = projects.filter((item) => item.slug !== project.slug);

    return (
        <ProjectDetailClient
            project={project}
            gallery={gallery}
            otherProjects={otherProjects}
        />
    );
}
