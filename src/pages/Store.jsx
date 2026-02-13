import { useMemo, useState } from "react";
import Seo from "../components/Seo.jsx";
import CategoryBar from "../components/CategoryBar.jsx";
import ProductCard from "../components/ProductCard.jsx";
import products from "../data/products";

export default function Store() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Skin care",
    "Immunity",
    "Digestion",
    "Women wellness",
    "Lifestyle",
  ];

  const filteredProducts = useMemo(
    () =>
      products.filter((p) => {
        const matchesCategory =
          activeCategory === "All" || p.category === activeCategory;
        const text = `${p.title} ${p.category}`.toLowerCase();
        const matchesSearch = text.includes(searchTerm.toLowerCase().trim());
        return matchesCategory && matchesSearch;
      }),
    [activeCategory, searchTerm]
  );

  return (
    <>
      <Seo title="Store" />
      <section className="store-hero">
        <div className="container">
          <h1>Store</h1>
          <input
            className="search-input"
            placeholder="Search for Amrutam care"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <p className="search-helper">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>
      </section>

      <section className="container section">
        <CategoryBar
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <h2 className="section-heading">Wellness Collection</h2>

        {filteredProducts.length === 0 ? (
          <p className="empty-state">
            No products match your search. Try clearing filters.
          </p>
        ) : (
          <div className="prod-grid">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
