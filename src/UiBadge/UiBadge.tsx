import cn from "classnames";

import styles from "./styles.module.css";

export type UiBadgeColor =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "neutral";

export interface IUiBadgeProps {
  children: React.ReactNode;
  color?: UiBadgeColor;
  /** filled — сплошная заливка, light — мягкий фон, outline — только рамка */
  variant?: "filled" | "light" | "outline";
  size?: "sm" | "md";
}

const UiBadge = (props: IUiBadgeProps) => {
  const { children, color = "primary", variant = "light", size = "md" } = props;

  return (
    <span
      className={cn(
        styles.wrapper,
        styles[`color-${color}`],
        styles[`variant-${variant}`],
        styles[`size-${size}`],
      )}
    >
      {children}
    </span>
  );
};

export default UiBadge;
