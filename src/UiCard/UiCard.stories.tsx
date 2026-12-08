import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import UiCard from "./UiCard";

// Встроенная SVG-картинка, чтобы истории не зависели от внешних ресурсов
const IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#c9822f"/><ellipse cx="200" cy="150" rx="70" ry="100" fill="#5a321b" transform="rotate(25 200 150)"/><path d="M175 70 C 225 130, 175 170, 225 230" stroke="#c9822f" stroke-width="10" fill="none"/></svg>`,
  );

const meta = {
  title: "Ui-Kit/Составные/UiCard",
  component: UiCard,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "inline-radio", options: ["elevated", "outlined"] },
    orientation: {
      control: "inline-radio",
      options: ["vertical", "horizontal"],
    },
    badgeColor: {
      control: "select",
      options: ["primary", "secondary", "success", "danger", "neutral"],
    },
  },
  args: {
    title: "Эфиопия Иргачефф",
    description: "Цветочный аромат, ноты бергамота и персика. Светлая обжарка.",
    image: IMAGE,
    imageAlt: "Кофейное зерно",
    price: 890,
    actionLabel: "В корзину",
    onAction: fn(),
  },
  decorators: [
    (Story, { args }) => (
      <div style={{ maxWidth: args.orientation === "horizontal" ? 560 : 300 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiCard>;

type Story = StoryObj<typeof meta>;

export const Product: Story = {
  args: { badge: "Хит" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("890 ₽")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "В корзину" }));
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
};

export const Sale: Story = {
  args: {
    badge: "-20%",
    badgeColor: "danger",
    price: 1190,
    oldPrice: 1490,
  },
};

export const Outlined: Story = {
  args: { variant: "outlined" },
};

export const Horizontal: Story = {
  args: { orientation: "horizontal", badge: "Новинка", badgeColor: "success" },
};

/** Карточка без цены и картинки — например, для блока преимуществ */
export const InfoCard: Story = {
  args: {
    image: undefined,
    price: undefined,
    actionLabel: undefined,
    badge: "Свежесть",
    title: "Обжарка под заказ",
    description: "Отправляем кофе не позднее 3 дней после обжарки.",
    variant: "outlined",
  },
};

export default meta;
