const defaultCategories = [
  "All",
  "Skin care",
  "Immunity",
  "Digestion",
  "Women wellness",
  "Lifestyle",
];

export default function CategoryBar({
  categories,
  activeCategory,
  onSelectCategory,
}) {
  const list = categories && categories.length ? categories : defaultCategories;

  return (
    <div className="category-bar">
      {list.map((c) => (
        <button
          key={c}
          type="button"
          className={`cat-pill ${
            activeCategory === c ? "cat-pill-active" : ""
          }`}
          onClick={() => onSelectCategory && onSelectCategory(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
