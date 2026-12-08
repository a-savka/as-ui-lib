import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, userEvent, within } from "storybook/test";

import UiInput from "./UiInput";

const meta = {
  title: "Ui-Kit/Простые/UiInput",
  component: UiInput,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    variant: { control: "inline-radio", options: ["outlined", "filled"] },
    type: {
      control: "select",
      options: ["text", "email", "tel", "password", "search"],
    },
  },
  args: {
    value: "",
    setValue: fn(),
    label: "Имя",
    placeholder: "Введите имя",
  },
  // UiInput контролируемый: храним значение в локальном состоянии истории
  render: function Render(args) {
    const [value, setLocalValue] = useState(args.value);

    const setValue = (nextValue: string) => {
      args.setValue(nextValue);
      setLocalValue(nextValue);
    };

    return (
      <div style={{ maxWidth: 360 }}>
        <UiInput {...args} value={value} setValue={setValue} />
      </div>
    );
  },
} satisfies Meta<typeof UiInput>;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByLabelText("Имя");
    await userEvent.type(input, "Анна");
    await expect(args.setValue).toHaveBeenLastCalledWith("Анна");
    await expect(input).toHaveValue("Анна");
  },
};

export const Filled: Story = {
  args: { variant: "filled", value: "Текст в поле" },
};

export const WithHint: Story = {
  args: {
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
    hint: "Не будем присылать спам",
  },
};

export const WithError: Story = {
  args: {
    label: "Телефон",
    type: "tel",
    value: "123",
    error: "Введите номер полностью",
    required: true,
  },
};

export const Disabled: Story = {
  args: { disabled: true, value: "Недоступно" },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <UiInput {...args} size="sm" label="Small" />
      <UiInput {...args} size="md" label="Medium" />
      <UiInput {...args} size="lg" label="Large" />
    </div>
  ),
};

export default meta;
