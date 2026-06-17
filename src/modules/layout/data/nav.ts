export interface NavLink {
  label: string;
  href: string;
}

/** Âncoras com prefixo "/" para funcionarem também a partir das páginas de detalhe. */
export const navLinks: NavLink[] = [
  { label: 'Projetos', href: '/#projetos' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Contato', href: '/#contato' },
];
