import type { Meta, StoryObj } from "@storybook/react-vite";

import UiBadge from "./UiBadge";

const COLORS = ["primary", "secondary", "success", "danger", "neutral"] as const;

const meta = {
  title: "Ui-Kit/Простые/UiBadge",
  component: UiBadge,
  tags: ["autodocs"],
  argTypes: {
    color: { control: "select", options: COLORS },
    variant: {
      control: "inline-radio",
      options: ["filled", "light", "outline"],
    },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
  args: {
    children: "Новинка",
  },
} satisfies Meta<typeof UiBadge>;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const Filled: Story = {
  args: { variant: "filled", color: "secondary", children: "Хит" },
};

export const Outline: Story = {
  args: { variant: "outline", color: "success", children: "В наличии" },
};

export const Small: Story = {
  args: { size: "sm", color: "danger", children: "-20%" },
};

/** Все цвета во всех вариантах */
export const Palette: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      {(["filled", "light", "outline"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 8 }}>
          {COLORS.map((color) => (
            <UiBadge {...args} key={color} color={color} variant={variant}>
              {color}
            </UiBadge>
          ))}
        </div>
      ))}
    </div>
  ),
};

export default meta;
