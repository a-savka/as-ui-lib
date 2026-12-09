# as-ui-lib

Библиотека React UI-компонентов с документацией в Storybook и поддержкой светлой/тёмной темы.
Используется в лендинге [as-app](https://github.com/<github-user>/as-app).

- **Storybook (деплой):** [https://<storybook-project>.vercel.app](https://a-savka.github.io/as-ui-lib)
- **NPM:** https://www.npmjs.com/package/as-ui-lib
- **Лендинг на этой библиотеке:** [https://<landing-project>.vercel.app](https://a-savka.github.io/as-app/)

## Компоненты

| Тип       | Компонент     | Основные пропсы                                                         |
| --------- | ------------- | ----------------------------------------------------------------------- |
| Простой   | `UiButton`    | `variant` (contained/outlined/text), `color`, `size`, `icon`, `fullWidth`, `disabled` |
| Простой   | `UiInput`     | `value`, `setValue`, `label`, `hint`, `error`, `variant`, `size`, `type` |
| Простой   | `UiSwitch`    | `checked`, `setChecked`, `label`, `color`, `size`, `labelPosition`      |
| Простой   | `UiBadge`     | `color` (5 цветов), `variant` (filled/light/outline), `size`            |
| Сложный   | `UiAccordion` | `items`, `multiple`, `defaultOpen`, `variant`, `onChange`               |
| Сложный   | `UiModal`     | `open`, `onClose`, `title`, `size`, `closeOnOverlayClick`, слоты `Body` / `Footer` |
| Составной | `UiCard`      | `title`, `description`, `image`, `price`, `oldPrice`, `badge`, `actionLabel`, `variant`, `orientation` |
| Составной | `UiNavbar`    | `logo`, `links`, `activeHref`, `actions`, `variant`, `sticky`           |

Тема: `ThemeProvider` + хук `useTheme()` (`theme`, `setTheme`, `toggleTheme`).
Все цвета заданы CSS-переменными в `src/theme/tokens.css`.

## Установка

```bash
npm install as-ui-lib
```

Нужны `react` и `react-dom` версии 19+ (peerDependencies).

```tsx
// main.tsx
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "as-ui-lib";
import "as-ui-lib/styles.css";

import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="light">
    <App />
  </ThemeProvider>,
);
```

```tsx
import { UiButton, UiSwitch, useTheme } from "as-ui-lib";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <UiSwitch
      label="Тёмная тема"
      checked={theme === "dark"}
      setChecked={toggleTheme}
    />
  );
};
```

## Разработка

Требуется Node.js 22.13+ (или 24).

```bash
npm install          # зависимости
npm run storybook    # Storybook на http://localhost:6006
npm run build        # сборка пакета в dist/ (JS + styles.css + .d.ts)
npm run build-storybook  # статический Storybook в storybook-static/
npm run lint         # ESLint
npm run typecheck    # проверка типов
npm test             # тесты историй (play-функции) в Chromium через Vitest
```

Перед первым запуском тестов один раз установите браузер: `npx playwright install chromium`.

## Структура

```
src/
  UiButton/
    UiButton.tsx          # компонент
    UiButton.stories.tsx  # истории + тесты взаимодействия
    styles.module.css     # стили (CSS Modules)
    index.ts
  ...
  theme/                  # ThemeProvider, useTheme, tokens.css
  docs/                   # страницы «Введение» и «Темизация» в Storybook
  index.ts                # публичный API пакета
```
