import type { Preview } from "@storybook/react-vite";
import { ThemeProvider, type UiTheme } from "../src/theme/ThemeProvider";

const preview: Preview = {
  // Переключатель темы в верхней панели Storybook
  globalTypes: {
    theme: {
      description: "Тема компонентов",
      toolbar: {
        title: "Тема",
        icon: "mirror",
        items: [
          { value: "light", title: "Светлая", icon: "sun" },
          { value: "dark", title: "Тёмная", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as UiTheme;

      return (
        // key пересоздаёт провайдер при смене темы в тулбаре
        <ThemeProvider key={theme} defaultTheme={theme}>
          <div style={{ padding: 24 }}>
            <Story />
          </div>
        </ThemeProvider>
      );
    },
  ],
  parameters: {
    layout: "fullscreen",
    options: {
      storySort: {
        order: [
          "Введение",
          "Темизация",
          "Ui-Kit",
          ["Простые", "Сложные", "Составные"],
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
