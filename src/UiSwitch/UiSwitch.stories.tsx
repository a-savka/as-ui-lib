import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, userEvent, within } from "storybook/test";

import UiSwitch from "./UiSwitch";

const meta = {
  title: "Ui-Kit/Простые/UiSwitch",
  component: UiSwitch,
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "inline-radio",
      options: ["primary", "secondary", "danger"],
    },
    size: { control: "inline-radio", options: ["sm", "md"] },
    labelPosition: { control: "inline-radio", options: ["left", "right"] },
  },
  args: {
    checked: false,
    setChecked: fn(),
    label: "Получать новости",
  },
  // Контролируемый компонент: состояние хранится в истории
  render: function Render(args) {
    const [checked, setLocalChecked] = useState(args.checked);

    const setChecked = (nextChecked: boolean) => {
      args.setChecked(nextChecked);
      setLocalChecked(nextChecked);
    };

    return <UiSwitch {...args} checked={checked} setChecked={setChecked} />;
  },
} satisfies Meta<typeof UiSwitch>;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  play: async ({ canvasElement, args }) => {
    const control = within(canvasElement).getByRole("switch");
    await userEvent.click(control);
    await expect(args.setChecked).toHaveBeenCalledWith(true);
    await expect(control).toBeChecked();
  },
};

export const Checked: Story = {
  args: { checked: true },
};

export const Secondary: Story = {
  args: { checked: true, color: "secondary" },
};

export const Small: Story = {
  args: { size: "sm", checked: true },
};

export const LabelLeft: Story = {
  args: { labelPosition: "left", label: "Тёмная тема" },
};

export const Disabled: Story = {
  args: { disabled: true, checked: true },
};

export default meta;
