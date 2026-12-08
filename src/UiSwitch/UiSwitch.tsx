import { useId } from "react";
import cn from "classnames";

import type { UiColor } from "../types";
import styles from "./styles.module.css";

export interface IUiSwitchProps {
  checked: boolean;
  setChecked: (checked: boolean) => void;
  /** Текст рядом с переключателем */
  label?: React.ReactNode;
  color?: UiColor;
  size?: "sm" | "md";
  /** С какой стороны от переключателя стоит подпись */
  labelPosition?: "left" | "right";
  disabled?: boolean;
  name?: string;
  "aria-label"?: string;
}

const UiSwitch = (props: IUiSwitchProps) => {
  const {
    checked,
    setChecked,
    label,
    color = "primary",
    size = "md",
    labelPosition = "right",
    disabled = false,
    name,
    "aria-label": ariaLabel,
  } = props;

  const id = useId();

  const onChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setChecked(event.target.checked);
  };

  return (
    <label
      htmlFor={id}
      className={cn(
        styles.wrapper,
        styles[`size-${size}`],
        styles[`color-${color}`],
        {
          [styles.labelLeft]: labelPosition === "left",
          [styles.disabled]: disabled,
        },
      )}
    >
      <input
        id={id}
        name={name}
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        aria-label={ariaLabel}
        className={styles.input}
      />
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};

export default UiSwitch;
