import { useEffect, useId } from "react";
import cn from "classnames";

import styles from "./styles.module.css";

export interface IUiModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Заголовок окна (используется и как доступное имя диалога) */
  title?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  /** Закрывать ли окно по клику на затемнённый фон */
  closeOnOverlayClick?: boolean;
}

const UiModal = (props: IUiModalProps) => {
  const {
    open,
    onClose,
    children,
    title,
    size = "md",
    closeOnOverlayClick = true,
  } = props;

  const titleId = useId();

  // Закрытие по Escape и блокировка прокрутки страницы, пока окно открыто
  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const onOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnOverlayClick && event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={onOverlayClick}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={cn(styles.wrapper, styles[`size-${size}`])}
      >
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Закрыть"
        >
          ×
        </button>
        {title && (
          <header className={styles.header}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
          </header>
        )}
        {children}
      </div>
    </div>
  );
};

interface ISlotProps {
  children: React.ReactNode;
}

const UiModalBody = (props: ISlotProps) => (
  <div className={styles.body}>{props.children}</div>
);
const UiModalFooter = (props: ISlotProps) => (
  <footer className={styles.footer}>{props.children}</footer>
);

// Составной компонент: <UiModal.Body>, <UiModal.Footer>
UiModal.Body = UiModalBody;
UiModal.Footer = UiModalFooter;

export default UiModal;
