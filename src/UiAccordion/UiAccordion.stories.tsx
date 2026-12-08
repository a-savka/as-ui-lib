import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import UiAccordion from "./UiAccordion";

const ITEMS = [
  {
    id: "delivery",
    title: "Как быстро вы доставляете?",
    content: "По городу — в день заказа, по России — от 2 до 5 дней.",
  },
  {
    id: "roast",
    title: "Когда обжаривается кофе?",
    content: "Мы обжариваем зерно под каждый заказ, не реже двух раз в неделю.",
  },
  {
    id: "grind",
    title: "Можно ли смолоть зерно?",
    content: "Да, при заказе выберите способ заваривания — смелем под него.",
  },
  {
    id: "wholesale",
    title: "Работаете с кофейнями? (скоро)",
    content: "Оптовые поставки появятся в следующем сезоне.",
    disabled: true,
  },
];

const meta = {
  title: "Ui-Kit/Сложные/UiAccordion",
  component: UiAccordion,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "inline-radio", options: ["separated", "bordered"] },
  },
  args: {
    items: ITEMS,
    multiple: false,
    onChange: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 560 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiAccordion>;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: /доставляете/ });
    const second = canvas.getByRole("button", { name: /обжаривается/ });

    await userEvent.click(first);
    await expect(first).toHaveAttribute("aria-expanded", "true");

    // В режиме одного пункта открытие второго закрывает первый
    await userEvent.click(second);
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(args.onChange).toHaveBeenLastCalledWith(["roast"]);
  },
};

export const Bordered: Story = {
  args: { variant: "bordered" },
};

export const Multiple: Story = {
  args: { multiple: true, defaultOpen: ["delivery", "roast"] },
};

export const DefaultOpen: Story = {
  args: { defaultOpen: ["grind"] },
};

export default meta;
