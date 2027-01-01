import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, MapPin, Trophy } from 'lucide-react';
import { HeroBanner } from '../components/HeroBanner';
import { SafeImage } from '../components/SafeImage';
import { CTABanner } from '../components/CTABanner';
import { ProjectLightbox } from '../components/ProjectLightbox';
import {
  HERO_IMAGES,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../config/site';

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#F4EEE3] text-[#181818]">
      <HeroBanner
        title="Our Projects"
        subtitle="Quality Work. Lasting Impact."
        breadcrumb="Projects"
        image={HERO_IMAGES.projects}
        imageAlt="Modern villa exterior with warm exterior lighting and driveway"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Filter Pills: single horizontally scrollable row on mobile with right-edge fade hint */}
        <div className="relative -mx-4 sm:mx-0">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-nowrap overflow-x-auto pb-1 no-scrollbar items-center justify-start sm:justify-center md:flex-wrap gap-2 md:gap-3 px-4 pr-10 sm:px-0"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 whitespace-nowrap min-h-[38px] md:min-h-[44px] rounded-full px-3.5 py-2 md:px-6 md:py-2.5 text-xs md:text-[14px] font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AE5C] text-[#070707] shadow-sm'
                      : 'bg-[#111111] text-[#F4EEE3] border border-[#D4AE5C]/25 hover:border-[#D4AE5C]/65 hover:text-[#E3C57E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          {/* Right-edge cream gradient fade cueing horizontal scroll on phones */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 bottom-1 w-10 bg-gradient-to-l from-[#F4EEE3] via-[#F4EEE3]/70 to-transparent md:hidden"
          />
        </div>

        {/* Gallery Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.button
                  layout
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  aria-label={`View details for ${project.title}`}
                  className="group text-left overflow-hidden rounded-2xl border border-[#DFD6C5] bg-[#FBF8F2] shadow-sm transition-all duration-300 hover:border-[#D4AE5C]/60 hover:shadow-lg cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                    <SafeImage
                      src={project.image}
                      alt={project.alt}
                      variant="dark"
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover photo-warm-card transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#070707]/82 via-transparent to-transparent"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[#070707]/85 border border-[#D4AE5C]/45 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#D4AE5C]">
                      {project.category}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="font-display text-[19px] font-semibold text-[#F4EEE3] leading-snug group-hover:text-[#E3C57E] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#F4EEE3]/85">
                        <MapPin className="h-3.5 w-3.5 text-[#D4AE5C]" aria-hidden="true" />
                        <span>{project.location}</span>
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-12 rounded-2xl border border-[#DFD6C5] bg-[#FBF8F2] px-6 py-14 text-center">
            <Building2 className="mx-auto h-10 w-10 text-[#B08A3A]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-xl font-semibold text-[#181818]">
              No projects in this category yet
            </h3>
            <p className="mt-1.5 text-[14px] text-[#524D46]">
              Choose another filter to explore our completed and ongoing work.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#D4AE5C] px-6 text-[13px] font-semibold text-[#070707] hover:bg-[#E3C57E]"
            >
              View All Projects
            </button>
          </div>
        )}

        <p className="mt-8 text-center text-[12px] sm:text-[13px] text-[#524D46]">
          Representative portfolio preview. Completed Harihar project photos will be updated on launch.
        </p>
      </section>

      <CTABanner
        heading="Your Dream Project is Our Next Priority"
        actionLabel="Request a Site Visit"
        actionTo="/contact"
        leadingIcon={<Trophy className="h-6 w-6 stroke-[1.7]" aria-hidden="true" />}
        backgroundImage={HERO_IMAGES.projects}
      />

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
