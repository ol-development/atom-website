"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { featuredProjects } from "@/data/projects";
import { easeExpo } from "@/lib/animations";

export default function FeaturedWork() {
  return (
    <section className="section-pad border-t border-border">
      {/* Header */}
      <div className="mb-12 flex items-end justify-between gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="display-lg font-normal"
        >
          Featured Work
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Link href="/work" className="pill hidden md:inline-flex">
            See More Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>

      {/* Top row: first two projects side by side */}
      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.slice(0, 2).map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} tall />
        ))}
      </div>

      {/* Bottom row: three projects */}
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {featuredProjects.slice(2).map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index + 2} tall={false} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <Link href="/work" className="pill mt-10 md:hidden">
          See More Projects <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  tall,
}: {
  project: (typeof featuredProjects)[number];
  index: number;
  tall: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: easeExpo, delay: index * 0.07 }}
    >
      <Link href={project.href} data-cursor="view" className="group block">
        <div className={`overflow-hidden bg-panel ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
          <img
            src={project.image}
            alt={project.title}
            className="image-cover transition duration-700 group-hover:scale-105"
          />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-normal uppercase tracking-wider text-muted">
              {project.year} · {project.tags.join(" · ")}
            </p>
            <h3 className="heading-card underline-draw mt-2">
              {project.title}
            </h3>
          </div>
          <ArrowRight className="mt-2 h-5 w-5 shrink-0 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:-rotate-45" />
        </div>
      </Link>
    </motion.div>
  );
}
