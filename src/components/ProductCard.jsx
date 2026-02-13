import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <article className="prod-card">
      {product.badge && <span className="prod-badge">{product.badge}</span>}

      <Link to={`/store/${product.id}`} className="prod-img-wrapper">
        <img src={product.img} alt={product.title} className="prod-img" />
      </Link>

      <p className="prod-category">{product.category}</p>
      <p className="prod-title">{product.title}</p>

      <div className="prod-meta-row">
        <p className="prod-price">₹{product.price}</p>
        <span className="prod-rating">★ 4.8 · Ayurvedic</span>
      </div>

      <div className="prod-actions">
        <button className="icon-btn" type="button">
          ♡
        </button>
        <button className="icon-btn icon-btn-filled" type="button">
          🛒
        </button>
      </div>
    </article>
  );
}
