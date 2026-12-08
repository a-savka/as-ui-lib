import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";

import UiButton from "../UiButton";
import UiModal from "./UiModal";

const meta = {
  title: "Ui-Kit/Сложные/UiModal",
  component: UiModal,
  tags: ["autodocs"],
  parameters: {
    // В Docs каждая история в своём iframe, чтобы оверлей не закрывал страницу
    docs: { story: { inline: false, height: "420px" } },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    children: { control: false },
  },
  args: {
    open: false,
    onClose: fn(),
    title: "Подтвердите заказ",
    size: "md",
    closeOnOverlayClick: true,
    children: null,
  },
  // Кнопка открытия + локальное состояние open
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);

    const close = () => {
      args.onClose();
      setOpen(false);
    };

    return (
      <>
        <UiButton onClick={() => setOpen(true)}>
          Открыть окно
        </UiButton>
        <UiModal {...args} open={open} onClose={close}>
          <UiModal.Body>
            Эфиопия Иргачефф, 250 г — 890 ₽. Доставка завтра с 10:00 до 14:00.
          </UiModal.Body>
          <UiModal.Footer>
            <UiButton variant="text" onClick={close}>
              Отмена
            </UiButton>
            <UiButton onClick={close}>Подтвердить</UiButton>
          </UiModal.Footer>
        </UiModal>
      </>
    );
  },
} satisfies Meta<typeof UiModal>;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  play: async ({ args }) => {
    // Окно рендерится поверх всего, поэтому ищем по screen
    await userEvent.click(screen.getByRole("button", { name: "Открыть окно" }));
    const dialog = await screen.findByRole("dialog");
    // Ждём окончания анимации появления
    await waitFor(() => expect(dialog).toBeVisible());

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(args.onClose).toHaveBeenCalled());
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  },
};

export const Opened: Story = {
  args: { open: true },
};

export const Small: Story = {
  args: { open: true, size: "sm", title: "Удалить товар?" },
};

export const Large: Story = {
  args: { open: true, size: "lg" },
};

export const WithoutTitle: Story = {
  args: { open: true, title: undefined },
};

export default meta;
