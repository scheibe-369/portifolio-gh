import { projects } from '../data/projects';
import type { Project } from '../types/project';

export const getAllProjects = (): Project[] => projects;

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
