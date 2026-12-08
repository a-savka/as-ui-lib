import { useId } from "react";
import cn from "classnames";

import type { UiSize } from "../types";
import styles from "./styles.module.css";

export interface IUiInputProps {
  value: string;
  setValue: (value: string) => void;
  /** Подпись над полем */
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "password" | "search";
  /** Подсказка под полем */
  hint?: string;
  /** Текст ошибки: поле подсвечивается красным */
  error?: string;
  size?: UiSize;
  variant?: "outlined" | "filled";
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  /** Доступное имя, если подписи на экране нет */
  "aria-label"?: string;
}

const UiInput = (props: IUiInputProps) => {
  const {
    value,
    setValue,
    label,
    placeholder,
    type = "text",
    hint,
    error,
    size = "md",
    variant = "outlined",
    disabled = false,
    required = false,
    name,
    id,
    "aria-label": ariaLabel,
  } = props;

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  const onChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setValue(event.target.value);
  };

  return (
    <div className={cn(styles.wrapper, { [styles.disabled]: disabled })}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required}> *</span>}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        aria-label={ariaLabel}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          styles.input,
          styles[`size-${size}`],
          styles[`variant-${variant}`],
          { [styles.invalid]: Boolean(error) },
        )}
      />
      {message && (
        <span
          id={messageId}
          className={cn(styles.message, { [styles.errorText]: error })}
        >
          {message}
        </span>
      )}
    </div>
  );
};

export default UiInput;
