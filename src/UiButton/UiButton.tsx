import cn from "classnames";

import type { UiColor, UiSize } from "../types";
import styles from "./styles.module.css";

export interface IUiButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  /** Визуальный вариант кнопки */
  variant?: "contained" | "outlined" | "text";
  /** Цветовая схема */
  color?: UiColor;
  size?: UiSize;
  /** Растянуть на всю ширину контейнера */
  fullWidth?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  /** Иконка или любой элемент перед текстом */
  icon?: React.ReactNode;
  "aria-label"?: string;
}

const UiButton = (props: IUiButtonProps) => {
  const {
    children,
    onClick,
    variant = "contained",
    color = "primary",
    size = "md",
    fullWidth = false,
    disabled = false,
    type = "button",
    icon,
    "aria-label": ariaLabel,
  } = props;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        styles.wrapper,
        styles[`variant-${variant}`],
        styles[`color-${color}`],
        styles[`size-${size}`],
        { [styles.fullWidth]: fullWidth },
      )}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </button>
  );
};

export default UiButton;
