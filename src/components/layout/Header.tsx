import { useCallback, useEffect, useRef, useState } from 'react';
import type { NavItem } from '../../types';
import { site } from '../../data/site';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useScrolled } from '../../hooks/useScrolled';
import { ShareButton } from './ShareButton';
import './Header.css';

interface HeaderProps {
  items: NavItem[];
  /** id da seção visível no momento (recebe o destaque no menu). */
  activeId: string;
}

/**
 * Cabeçalho fixo. No desktop: logotipo + menu horizontal que "encolhe" ao rolar.
 * No celular: o mesmo <nav> vira um menu lateral aberto por um botão.
 */
export function Header({ items, activeId }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);
  const isMobile = useMediaQuery('(max-width: 859px)');
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  const menuIsOpen = open && isMobile;
  useFocusTrap(navRef, menuIsOpen, close);

  // Trava a rolagem da página enquanto o menu lateral está aberto.
  useEffect(() => {
    document.body.style.overflow = menuIsOpen ? 'hidden' : '';
    if (menuIsOpen) navRef.current?.querySelector<HTMLElement>('a')?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuIsOpen]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header__bar">
        <a className="header__brand" href="#home" aria-label={`${site.name} — início`}>
          <span className="header__brand-mark" aria-hidden="true">
            DA
          </span>
          <span className="header__brand-name">{site.name}</span>
        </a>

        <nav
          ref={navRef}
          id="primary-nav"
          className={`nav ${menuIsOpen ? 'is-open' : ''}`}
          aria-label="Principal"
        >
          <ul className="nav__list">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  className="nav__link"
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ShareButton />

        <button
          ref={toggleRef}
          type="button"
          className="header__toggle"
          aria-expanded={menuIsOpen}
          aria-controls="primary-nav"
          aria-label={menuIsOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="header__toggle-bars" aria-hidden="true" />
        </button>
      </div>

      <div
        className={`header__backdrop ${menuIsOpen ? 'is-open' : ''}`}
        onClick={close}
        aria-hidden="true"
      />
    </header>
  );
}