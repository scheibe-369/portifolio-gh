import type { ImageMetadata } from 'astro';

export type ProjectCategory =
  | 'SaaS'
  | 'CRM'
  | 'Agente de IA'
  | 'Plataforma Web'
  | 'Automação / Cobrança';

/**
 * Estratégia de normalização da logo sobre o card escuro da GH.
 * Derivada da auditoria de alpha dos PNGs (fundos inconsistentes).
 */
export type LogoPlate =
  | 'transparent' // PNG com alpha → assenta direto no card escuro
  | 'light' // arte clara/creme → placa off-white
  | 'dark' // fundo escuro/navy "queimado" → placa escura + anel de acento
  | 'accent'; // placa tingida com o acento do projeto

export interface ProjectFeature {
  label: string;
  /** Nome de ícone Iconify (set Solar), ex.: 'solar:card-bold-duotone'. */
  icon: string;
}

export interface Project {
  /* identidade / rota */
  slug: string;
  name: string;
  client: string;
  category: ProjectCategory;
  year: number;

  /* copy do card + hero */
  tagline: string;
  summary: string;

  /* corpo do case study */
  problem: string;
  solution: string;
  features: ProjectFeature[];
  stack: string[];

  /* visual / capa */
  accent: string;
  cover: ImageMetadata;
  coverAlt: string;
  plate: LogoPlate;
  /** Cor exata do fundo "queimado" do PNG, p/ a logo fundir sem emenda na placa. */
  plateBg?: string;

  /* seo */
  metaDescription: string;
}
