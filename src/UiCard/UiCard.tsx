import cn from "classnames";

import UiBadge, { type UiBadgeColor } from "../UiBadge/UiBadge";
import UiButton from "../UiButton";
import styles from "./styles.module.css";

export interface IUiCardProps {
  title: string;
  description?: React.ReactNode;
  /** URL изображения */
  image?: string;
  imageAlt?: string;
  /** Цена; если задана — показывается в подвале карточки */
  price?: number;
  /** Старая цена — показывается зачёркнутой */
  oldPrice?: number;
  currency?: string;
  /** Ярлык в углу изображения */
  badge?: string;
  badgeColor?: UiBadgeColor;
  /** Текст кнопки действия; без него кнопка не выводится */
  actionLabel?: string;
  onAction?: () => void;
  /** elevated — с тенью, outlined — с рамкой */
  variant?: "elevated" | "outlined";
  /** vertical — изображение сверху, horizontal — слева */
  orientation?: "vertical" | "horizontal";
}

const formatPrice = (value: number, currency: string): string =>
  `${new Intl.NumberFormat("ru-RU").format(value)} ${currency}`;

const UiCard = (props: IUiCardProps) => {
  const {
    title,
    description,
    image,
    imageAlt = "",
    price,
    oldPrice,
    currency = "₽",
    badge,
    badgeColor = "secondary",
    actionLabel,
    onAction,
    variant = "elevated",
    orientation = "vertical",
  } = props;

  const hasFooter = price !== undefined || actionLabel;

  return (
    <article
      className={cn(
        styles.wrapper,
        styles[`variant-${variant}`],
        styles[`orientation-${orientation}`],
      )}
    >
      {image && (
        <div className={styles.media}>
          <img src={image} alt={imageAlt} className={styles.image} />
          {badge && (
            <span className={styles.badge}>
              <UiBadge color={badgeColor} variant="filled">
                {badge}
              </UiBadge>
            </span>
          )}
        </div>
      )}

      <div className={styles.body}>
        {!image && badge && (
          <UiBadge color={badgeColor} size="sm">
            {badge}
          </UiBadge>
        )}
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}

        {hasFooter && (
          <div className={styles.footer}>
            {price !== undefined && (
              <div className={styles.prices}>
                <span className={styles.price}>
                  {formatPrice(price, currency)}
                </span>
                {oldPrice !== undefined && (
                  <s className={styles.oldPrice}>
                    {formatPrice(oldPrice, currency)}
                  </s>
                )}
              </div>
            )}
            {actionLabel && (
              <UiButton size="sm" onClick={onAction}>
                {actionLabel}
              </UiButton>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default UiCard;
