import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import UiButton from "../UiButton";
import UiNavbar from "./UiNavbar";

const LINKS = [
  { label: "Каталог", href: "#catalog" },
  { label: "О нас", href: "#about" },
  { label: "Вопросы", href: "#faq" },
  { label: "Контакты", href: "#contacts" },
];

const meta = {
  title: "Ui-Kit/Составные/UiNavbar",
  component: UiNavbar,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "inline-radio", options: ["solid", "transparent"] },
    logo: { control: false },
    actions: { control: false },
  },
  args: {
    logo: "☕ Зерно",
    links: LINKS,
    activeHref: "#catalog",
    onLinkClick: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ margin: -24 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiNavbar>;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "О нас" });
    // Не даём якорной ссылке менять адрес iframe во время теста
    link.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
    await userEvent.click(link);
    await expect(args.onLinkClick).toHaveBeenCalledWith(LINKS[1]);
    await expect(
      canvas.getByRole("link", { name: "Каталог" }),
    ).toHaveAttribute("aria-current", "page");
  },
};

export const WithActions: Story = {
  args: {
    actions: (
      <>
        <UiButton variant="text" size="sm">
          Войти
        </UiButton>
        <UiButton size="sm">Заказать</UiButton>
      </>
    ),
  },
};

export const Transparent: Story = {
  args: { variant: "transparent" },
};

/** Мобильная ширина: ссылки спрятаны под кнопку-бургер */
export const Mobile: Story = {
  args: {
    actions: <UiButton size="sm">Заказать</UiButton>,
  },
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const burger = canvas.getByRole("button", { name: "Открыть меню" });
    await userEvent.click(burger);
    await expect(burger).toHaveAttribute("aria-expanded", "true");
  },
};

export default meta;
