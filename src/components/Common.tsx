import { useId, useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import { ArrowUpRight, SearchX, X } from "lucide-react";
import type { Item } from "../types";
import { categories, kindLabels, statusLabels } from "../constants";
import { ItemArtwork } from "./Artwork";
export function ItemCard({
  item,
  index = 0,
}: {
  item: Item;
  index?: number;
}) {
  const category = categories.find((c) => c.id === item.category)!;
  return (
    <article className="item-card">
      <a
        href={`#/item/${item.id}`}
        className="card-art"
        aria-label={`${item.name}の詳細`}
      >
        <ItemArtwork item={item} />
        <span className="plate-caption">
          <span>NO. {String(index + 1).padStart(3, "0")}</span>
          <span className="plate-category">{category.en}</span>
          <span className="drawing-note">イメージ図</span>
        </span>
      </a>
      <div className="card-body">
        <div className="card-meta">
          <span>{category.short}</span>
          <span>{kindLabels[item.kind]}</span>
          {item.status === "discontinued" && (
            <span className="ended">終売</span>
          )}
        </div>
        <a className="card-title" href={`#/item/${item.id}`}>
          <h3>{item.name}</h3>
          <ArrowUpRight size={17} />
        </a>
        <p className="original-name">{item.originalName}</p>
        <p className="item-summary">{item.creative.summary}</p>
        <div className="tag-row">
          {item.tags.slice(0, 3).map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="card-bottom">
          <span>
            {item.introducedYear
              ? `${item.introducedYear}年〜`
              : "登場年 未確認"}
          </span>
        </div>
      </div>
    </article>
  );
}
export function Empty({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <SearchX size={32} strokeWidth={1} />
      <h3>{title}</h3>
      {children}
    </div>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <div className="heading-row">
        <h1>{title}</h1>
        {children}
      </div>
      <p>{description}</p>
    </div>
  );
}
export function Status({ item }: { item: Item }) {
  return (
    <span className={`status-badge ${item.status}`}>
      {statusLabels[item.status]}
    </span>
  );
}
export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const previousFocus = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="modal"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby={titleId}
    >
      <div className="heading-row">
        <h2 id={titleId}>{title}</h2>
        <button
          type="button"
          className="icon-button"
          aria-label="閉じる"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
