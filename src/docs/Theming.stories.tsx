import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import UiBadge from "../UiBadge";
import UiButton from "../UiButton";
import UiCard from "../UiCard";
import UiInput from "../UiInput";
import UiSwitch from "../UiSwitch";
import { ThemeProvider, type UiTheme } from "../theme/ThemeProvider";

const Showcase = ({ theme }: { theme: UiTheme }) => {
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(true);

  return (
    <ThemeProvider defaultTheme={theme}>
      <div style={{ display: "grid", gap: 16, padding: 24 }}>
        <strong>{theme === "light" ? "Светлая тема" : "Тёмная тема"}</strong>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <UiButton>Primary</UiButton>
          <UiButton color="secondary">Secondary</UiButton>
          <UiButton variant="outlined">Outlined</UiButton>
          <UiButton variant="text" color="danger">
            Danger
          </UiButton>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <UiBadge>primary</UiBadge>
          <UiBadge color="success" variant="filled">
            success
          </UiBadge>
          <UiBadge color="danger" variant="outline">
            danger
          </UiBadge>
        </div>
        <UiInput
          label="Email"
          placeholder="you@example.com"
          value={value}
          setValue={setValue}
        />
        <UiSwitch
          label="Подписка на новости"
          checked={checked}
          setChecked={setChecked}
        />
        <UiCard
          title="Колумбия Уила"
          description="Карамель, красное яблоко, молочный шоколад."
          price={790}
          badge="Новинка"
          actionLabel="В корзину"
        />
      </div>
    </ThemeProvider>
  );
};

const meta = {
  title: "Темизация",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

type Story = StoryObj<typeof meta>;

/** Одни и те же компоненты в светлой и тёмной теме */
export const SideBySide: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        margin: -24,
      }}
    >
      <Showcase theme="light" />
      <Showcase theme="dark" />
    </div>
  ),
};

export default meta;
