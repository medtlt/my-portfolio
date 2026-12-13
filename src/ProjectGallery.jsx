import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import catalog from './projects.json';

const { categories, projets } = catalog;

const englishCategories = {
  'Identité visuelle': 'Visual identity',
  'UI/UX': 'UI/UX',
  'Design graphique': 'Graphic design',
  'Réseaux sociaux': 'Social media',
  'Photo et retouche': 'Photography and retouching',
  'Vidéo et motion': 'Video and motion',
};

const labels = {
  FR: { all: 'Tous', filter: 'Filtrer les projets', original: 'Voir le projet original' },
  EN: { all: 'All', filter: 'Filter projects', original: 'View original project' },
};

export default function ProjectGallery({ language }) {
  const [category, setCategory] = useState('');
  const [openProject, setOpenProject] = useState(null);
  const copy = labels[language];
  const categoryLabel = (name) => language === 'FR' ? name : englishCategories[name];

  function selectCategory(next) {
    setCategory(next);
    setOpenProject(null);
  }

  return (
    <>
      <div role="group" aria-label={copy.filter} className="mb-8 flex flex-wrap gap-2">
        {['', ...categories].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === category}
            onClick={() => selectCategory(name)}
            className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-white aria-pressed:border-cyan-400 aria-pressed:bg-cyan-400 aria-pressed:font-semibold aria-pressed:text-slate-950"
          >
            {name ? categoryLabel(name) : copy.all}
          </button>
        ))}
      </div>
      <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {projets.filter((project) => !category || project.categorie === category).map((project) => {
          const expanded = openProject === project.id;
          const panelId = `project-${project.id}`;
          return (
            <article key={project.id} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpenProject(expanded ? null : project.id)}
                  className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <span className="block aspect-[8/5] overflow-hidden bg-gradient-to-br from-slate-800 to-slate-950">
                    <img
                      src={project.imageUrl}
                      alt=""
                      loading="lazy"
                      onError={(event) => { event.currentTarget.hidden = true; }}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex items-center justify-between gap-3 p-4">
                    <span>
                      <span className="mb-1 block text-xs font-medium text-cyan-300">{categoryLabel(project.categorie)}</span>
                      <span className="block text-lg font-semibold leading-snug">{project.titre}</span>
                    </span>
                    <ChevronDown aria-hidden="true" size={18} className={expanded ? 'shrink-0 rotate-180' : 'shrink-0'} />
                  </span>
                </button>
              </h3>
              <div id={panelId} hidden={!expanded}>
                {expanded && (
                  <div className="space-y-4 border-t border-slate-800 p-4">
                    {project.description && <p className="text-sm leading-relaxed text-slate-300">{project.description[language]}</p>}
                    {(project.medias ?? []).map((media) => media.type === 'video' ? (
                      <div key={media.lecteurUrl}>
                        <h4 className="mb-2 text-sm font-medium">{media.titre}</h4>
                        <iframe
                          src={media.lecteurUrl}
                          title={`${project.titre} — ${media.titre}`}
                          allow="encrypted-media; picture-in-picture; fullscreen"
                          allowFullScreen
                          loading="lazy"
                          className="aspect-video w-full rounded-lg bg-black"
                        />
                      </div>
                    ) : (
                      <a key={media.url} href={media.url} target="_blank" rel="noreferrer" className="block text-sm text-cyan-300 hover:underline">
                        {media.titre}
                      </a>
                    ))}
                    <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:underline">
                      {copy.original} <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
