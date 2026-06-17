import { useEffect, useState } from 'react';
import './MobileNav.css';

interface NavLink {
  label: string;
  href: string;
}

interface Props {
  links: NavLink[];
  whatsappUrl: string;
}

export default function MobileNav({ links, whatsappUrl }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="mnav">
      <button
        className="mnav__toggle"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`mnav__bar${open ? ' is-open' : ''}`} />
      </button>

      <div
        className={`mnav__panel${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <nav className="mnav__links" aria-label="Navegação mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a
            className="mnav__cta"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Fale com a GH
          </a>
        </nav>
      </div>
    </div>
  );
}
