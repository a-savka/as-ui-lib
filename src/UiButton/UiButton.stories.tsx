import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import UiButton from "./UiButton";

const meta = {
  title: "Ui-Kit/Простые/UiButton",
  component: UiButton,
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["contained", "outlined", "text"],
    },
    color: {
      control: "inline-radio",
      options: ["primary", "secondary", "danger"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    icon: { control: false },
  },
  args: {
    children: "Кнопка",
    disabled: false,
    onClick: fn(),
  },
} satisfies Meta<typeof UiButton>;

type Story = StoryObj<typeof meta>;

export const Contained: Story = {
  args: { variant: "contained" },
  // Тест взаимодействия: клик вызывает onClick
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Кнопка" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Outlined: Story = {
  args: { variant: "outlined" },
};

export const Text: Story = {
  args: { variant: "text" },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole("button");
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const WithIcon: Story = {
  args: { icon: "☕", children: "Заказать кофе" },
};

export const FullWidth: Story = {
  args: { fullWidth: true },
};

/** Все цвета и варианты рядом */
export const Colors: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      {(["primary", "secondary", "danger"] as const).map((color) => (
        <div key={color} style={{ display: "flex", gap: 12 }}>
          {(["contained", "outlined", "text"] as const).map((variant) => (
            <UiButton {...args} key={variant} color={color} variant={variant}>
              {color} / {variant}
            </UiButton>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <UiButton {...args} size="sm">
        Small
      </UiButton>
      <UiButton {...args} size="md">
        Medium
      </UiButton>
      <UiButton {...args} size="lg">
        Large
      </UiButton>
    </div>
  ),
};

export default meta;
