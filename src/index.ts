// Публичный API пакета as-ui-lib

// Простые компоненты
export { default as UiButton } from "./UiButton";
export { default as UiInput } from "./UiInput";
export { default as UiSwitch } from "./UiSwitch";
export { default as UiBadge } from "./UiBadge";

// Сложные компоненты
export { default as UiAccordion } from "./UiAccordion";
export { default as UiModal } from "./UiModal";

// Составные компоненты
export { default as UiCard } from "./UiCard";
export { default as UiNavbar } from "./UiNavbar";

// Тема
export { ThemeProvider, useTheme } from "./theme/ThemeProvider";

// Типы
export type { UiTheme } from "./theme/ThemeProvider";
export type { UiColor, UiSize } from "./types";
export type { IUiButtonProps } from "./UiButton/UiButton";
export type { IUiInputProps } from "./UiInput/UiInput";
export type { IUiSwitchProps } from "./UiSwitch/UiSwitch";
export type { IUiBadgeProps, UiBadgeColor } from "./UiBadge/UiBadge";
export type {
  IUiAccordionProps,
  IUiAccordionItem,
} from "./UiAccordion/UiAccordion";
export type { IUiModalProps } from "./UiModal/UiModal";
export type { IUiCardProps } from "./UiCard/UiCard";
export type { IUiNavbarProps, IUiNavLink } from "./UiNavbar/UiNavbar";
