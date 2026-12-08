import { useState } from "react";
import cn from "classnames";

import styles from "./styles.module.css";

export interface IUiNavLink {
  label: string;
  href: string;
}

export interface IUiNavbarProps {
  /** Логотип или название */
  logo: React.ReactNode;
  links: IUiNavLink[];
  /** Элементы справа: кнопки, переключатель темы и т.п. */
  actions?: React.ReactNode;
  /** href активной ссылки */
  activeHref?: string;
  /** solid — с фоном, transparent — прозрачная поверх контента */
  variant?: "solid" | "transparent";
  /** Прилипать к верху страницы при прокрутке */
  sticky?: boolean;
  onLinkClick?: (link: IUiNavLink) => void;
}

const UiNavbar = (props: IUiNavbarProps) => {
  const {
    logo,
    links,
    actions,
    activeHref,
    variant = "solid",
    sticky = false,
    onLinkClick,
  } = props;

  // Открыто ли меню на мобильных
  const [menuOpen, setMenuOpen] = useState(false);

  const onClick = (link: IUiNavLink) => {
    setMenuOpen(false);
    onLinkClick?.(link);
  };

  return (
    <header
      className={cn(styles.wrapper, styles[`variant-${variant}`], {
        [styles.sticky]: sticky,
      })}
    >
      <div className={styles.inner}>
        <div className={styles.logo}>{logo}</div>

        <button
          type="button"
          className={styles.burger}
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={cn(styles.burgerIcon, { [styles.cross]: menuOpen })} />
        </button>

        <div className={cn(styles.menu, { [styles.menuOpen]: menuOpen })}>
          <nav aria-label="Основная навигация">
            <ul className={styles.links}>
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => onClick(link)}
                    aria-current={link.href === activeHref ? "page" : undefined}
                    className={cn(styles.link, {
                      [styles.active]: link.href === activeHref,
                    })}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </div>
    </header>
  );
};

export default UiNavbar;
