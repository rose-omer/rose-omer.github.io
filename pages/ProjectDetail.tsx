import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { portfolioData } from '../data';
import ProjectCover from '../components/ProjectCover';
import ImageLightbox from '../components/ImageLightbox';
import PipelineDiagram from '../components/PipelineDiagram';
import Reveal from '../components/Reveal';
import NotFound from './NotFound';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const projects = portfolioData.projects;
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  if (!project) {
    return (
      <NotFound
        title="Proje Bulunamadı"
        message="Aradığınız proje mevcut değil veya kaldırılmış olabilir."
        to="/projects"
        linkLabel="Projelere Dön"
      />
    );
  }

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  // Eylemler: ilk sıradaki birincil düğme (canlı demo > indir > GitHub)
  const actions = [
    project.liveUrl && { href: project.liveUrl, label: 'Canlı demo', icon: ArrowUpRight, nudge: 'nudge-ur' },
    project.downloadUrl && { href: project.downloadUrl, label: 'Telefona indir', icon: Download, nudge: 'nudge-d' },
    project.githubUrl && { href: project.githubUrl, label: 'GitHub', icon: ArrowUpRight, nudge: 'nudge-ur' },
  ].filter(Boolean) as { href: string; label: string; icon: typeof ArrowUpRight; nudge: string }[];

  const paragraphs = project.fullDescription.split(/\n+/).filter(Boolean);
  const cover = <ProjectCover project={project} className="aspect-[16/10]" />;

  return (
    <article className="wrap pt-6 md:pt-10">
      <Link
        to="/projects"
        className="group-nudge -ml-1 inline-flex min-h-[44px] items-center gap-2 px-1 text-[15px] font-medium text-muted transition-colors duration-150 ease-in-out hover:text-ink"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Projelere dön
      </Link>

      <Reveal as="header" className="mt-6 max-w-[860px] md:mt-10">
        <h1 className="text-display font-semibold">{project.title}</h1>
        <p className="mt-4 text-[15px] font-medium text-muted">
          {project.org ? `${project.org} · ${project.category}` : project.category}
        </p>
        <p className="mt-5 max-w-[700px] text-lead text-muted">{project.shortDescription}</p>
        {actions.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {actions.map(({ href, label, icon: Icon, nudge }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'} max-sm:px-[18px]`}
              >
                {label}
                <Icon size={16} className={nudge} aria-hidden="true" />
                <span className="sr-only"> (yeni sekmede açılır)</span>
              </a>
            ))}
          </div>
        )}
      </Reveal>

      <Reveal delayMs={90} className="mt-12 md:mt-16">
        {/* İyex işleri: ekran görüntüsü yerine canlı akış şeması */}
        {project.diagram ? (
          <PipelineDiagram variant={project.diagram} />
        ) : (
          <figure className="group">
            {project.imageUrl ? (
              <ImageLightbox src={project.imageUrl} alt={`${project.title} ekran görüntüsü`}>
                {cover}
              </ImageLightbox>
            ) : (
              cover
            )}
          </figure>
        )}
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-12 md:mt-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
        <div className="max-w-[680px]">
          <section aria-labelledby="hakkinda">
            <h2 id="hakkinda" className="text-2xl font-semibold tracking-[-0.02em]">
              Proje hakkında
            </h2>
            <div className="mt-4 space-y-4 text-[17px] text-muted">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {project.features.length > 0 && (
            <section aria-labelledby="ozellikler" className="mt-12">
              <h2 id="ozellikler" className="text-2xl font-semibold tracking-[-0.02em]">
                Öne çıkan özellikler
              </h2>
              <ul className="mt-5 border-t border-ink">
                {project.features.map((f, i) => (
                  <li key={i} className="relative border-b border-line py-3.5 pl-6">
                    <span aria-hidden="true" className="absolute left-0.5 top-[26px] h-[1.5px] w-2 bg-brand" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside aria-labelledby="teknolojiler" className="lg:pt-1">
          <h2 id="teknolojiler" className="text-sm font-semibold text-muted">
            Kullanılan teknolojiler
          </h2>
          <ul className="tag-list mt-3">
            {project.technologies.map((t) => (
              <li key={t} className="tag text-[14px] text-ink">
                {t}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* Önceki / sonraki proje; liste başa döner. */}
      <nav aria-label="Diğer projeler" className="mt-20 grid grid-cols-1 border-t border-line sm:grid-cols-2 md:mt-28">
        <Link
          to={`/project/${prev.id}`}
          className="group group-nudge flex min-h-[88px] items-center gap-4 border-b border-line py-5 transition-colors duration-150 ease-in-out hover:bg-wash sm:border-b-0 sm:border-r sm:pr-6"
        >
          <ArrowLeft size={18} aria-hidden="true" className="flex-none text-soft group-hover:text-brand" />
          <span className="min-w-0">
            <span className="block text-sm text-muted">Önceki proje</span>
            <span className="block text-[17px] font-semibold">{prev.title}</span>
          </span>
        </Link>
        <Link
          to={`/project/${next.id}`}
          className="group group-nudge flex min-h-[88px] items-center justify-end gap-4 py-5 text-right transition-colors duration-150 ease-in-out hover:bg-wash sm:pl-6"
        >
          <span className="min-w-0">
            <span className="block text-sm text-muted">Sonraki proje</span>
            <span className="block text-[17px] font-semibold">{next.title}</span>
          </span>
          <ArrowRight size={18} aria-hidden="true" className="nudge-r flex-none text-soft group-hover:text-brand" />
        </Link>
      </nav>
    </article>
  );
};

export default ProjectDetail;
