import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import CaseStudy from '@/components/CaseStudy'
import { publishedCaseStudies as withCase } from '@/utils/caseStudies'
import projectsData from '@/utils/projects.json'

export function generateStaticParams() {
  return withCase.map((project) => ({ slug: project.id }))
}

// params is a promise as of Next 15
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = withCase.find(({ id }) => id === slug)
  if (!project) return {}

  const { name: title, image } = project
  const description = project.description.en
  return {
    metadataBase: new URL('https://gabiliz.dev'),
    title,
    description,
    openGraph: { title, description, images: image },
    twitter: { card: 'summary_large_image', title, description, images: image },
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = withCase.findIndex((project) => project.id === slug)
  if (index === -1) notFound()

  return (
    <CaseStudy
      project={withCase[index]}
      position={index + 1}
      totalProjects={projectsData.projects.length}
    />
  )
}
