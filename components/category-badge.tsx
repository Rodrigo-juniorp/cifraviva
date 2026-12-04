import { CATEGORY_LABELS, type Category } from "@/lib/types";
import { IconMusic } from "./icons";

const categoryClass: Record<Category, string> = {
  catolico: "badge-gold",
  protestante: "badge-forest",
  comum: "badge",
};

export function CategoryBadge({ category }: { category: Category }) {
  return (
    <span className={`badge ${categoryClass[category]}`}>
      <IconMusic className="h-3 w-3" />
      {CATEGORY_LABELS[category]}
    </span>
  );
}
