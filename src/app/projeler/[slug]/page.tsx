import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getProject, projectMetaTitle, toDescription, toTitleCaseTr } from "@/lib/content";
import ProjectDetailView from "./ProjectDetailView";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const result = await getProject(slug);
    if (!result) return { title: "Proje bulunamadı", robots: { index: false } };

    const { project, images } = result;
    const path = `/projeler/${project.slug || project.id}`;
    const cover = images.find((img) => img.is_cover)?.image_url || images[0]?.image_url;
    const description =
        toDescription(project.content) ||
        toDescription(
            `${toTitleCaseTr(project.title)}: ${project.client ? `${toTitleCaseTr(project.client)} için ` : ""}${project.year} yılında yürütülen ${project.category ? `${project.category.toLocaleLowerCase("tr-TR")} ` : ""}projesi. Karaoğlu Universal Mühendislik referansı.`
        );

    return {
        // projeler/layout.tsx başlık şablonunu sıfırladığı için site adını burada ekle
        title: projectMetaTitle(project.title, project.location),
        description,
        alternates: { canonical: path },
        openGraph: {
            url: path,
            title: toTitleCaseTr(project.title),
            description,
            images: cover ? [{ url: cover, alt: project.title }] : undefined,
        },
    };
}

export default async function ProjectDetailPage({ params }: Props) {
    const { slug } = await params;
    const result = await getProject(slug);
    if (!result) notFound();

    const { project, images } = result;

    // UUID'li eski adresleri okunabilir slug adresine topla
    if (project.slug && decodeURIComponent(slug) !== project.slug) {
        permanentRedirect(`/projeler/${project.slug}`);
    }

    return <ProjectDetailView project={project} images={images} />;
}
