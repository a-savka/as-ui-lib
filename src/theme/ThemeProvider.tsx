import { createContext, useContext, useState } from "react";

import "./tokens.css";
import styles from "./styles.module.css";

export type UiTheme = "light" | "dark";

interface IThemeContext {
  theme: UiTheme;
  setTheme: (theme: UiTheme) => void;
  toggleTheme: () => void;
}

interface IProps {
  children: React.ReactNode;
  /** Тема при первом рендере */
  defaultTheme?: UiTheme;
}

const ThemeContext = createContext<IThemeContext | null>(null);

export const ThemeProvider = (props: IProps) => {
  const { children, defaultTheme = "light" } = props;

  const [theme, setTheme] = useState<UiTheme>(defaultTheme);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      <div data-ui-theme={theme} className={styles.root}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme нужно использовать внутри ThemeProvider");
  }

  return context;
};
