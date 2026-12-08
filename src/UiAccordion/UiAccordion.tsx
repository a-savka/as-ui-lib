import { useId, useState } from "react";
import cn from "classnames";

import styles from "./styles.module.css";

export interface IUiAccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface IUiAccordionProps {
  items: IUiAccordionItem[];
  /** Можно ли раскрыть несколько пунктов одновременно */
  multiple?: boolean;
  /** id пунктов, открытых при первом рендере */
  defaultOpen?: string[];
  /** separated — отдельные карточки, bordered — единый блок с разделителями */
  variant?: "separated" | "bordered";
  onChange?: (openIds: string[]) => void;
}

const UiAccordion = (props: IUiAccordionProps) => {
  const {
    items,
    multiple = false,
    defaultOpen = [],
    variant = "separated",
    onChange,
  } = props;

  const [openIds, setOpenIds] = useState<string[]>(defaultOpen);
  const baseId = useId();

  const toggle = (id: string): void => {
    const isOpen = openIds.includes(id);
    let nextIds: string[];

    if (isOpen) {
      nextIds = openIds.filter((openId) => openId !== id);
    } else {
      nextIds = multiple ? [...openIds, id] : [id];
    }

    setOpenIds(nextIds);
    onChange?.(nextIds);
  };

  return (
    <div className={cn(styles.wrapper, styles[`variant-${variant}`])}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;

        return (
          <div
            key={item.id}
            className={cn(styles.item, { [styles.open]: isOpen })}
          >
            <h3 className={styles.heading}>
              <button
                id={buttonId}
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <span className={styles.chevron} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={styles.panel}
              hidden={!isOpen}
            >
              <div className={styles.content}>{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default UiAccordion;
