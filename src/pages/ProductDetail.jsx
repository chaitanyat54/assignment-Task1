import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import Seo from "../components/Seo.jsx";
import products from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const [qty, setQty] = useState(1);
  const [showFaq, setShowFaq] = useState(true);

  if (!product) {
    return (
      <section className="container section">
        <p>Product not found.</p>
        <Link to="/store" className="btn btn-outline">
          Back to store
        </Link>
      </section>
    );
  }

  const decreaseQty = () => setQty((q) => Math.max(1, q - 1));
  const increaseQty = () => setQty((q) => q + 1);

  return (
    <>
      <Seo title={product.title} />
      <section className="container section detail-layout">
        <div className="detail-left">
          <img
            src={product.img}
            alt={product.title}
            className="detail-main-img"
          />
          <div className="thumb-row">
            {product.images.map((img, idx) => (
              <img key={idx} src={img} className="thumb" alt="" />
            ))}
          </div>
        </div>

        <div className="detail-right">
          <p className="crumbs">
            <Link to="/store">Store</Link> / {product.category} /{" "}
            {product.title}
          </p>

          <h1>{product.title}</h1>

          <p className="detail-price">₹{product.price}</p>

          <div className="qty-and-cart">
            <div className="qty-box">
              <button type="button" onClick={decreaseQty}>
                -
              </button>
              <span>{qty}</span>
              <button type="button" onClick={increaseQty}>
                +
              </button>
            </div>
            <button className="btn btn-primary" type="button">
              Add {qty} to cart
            </button>
          </div>

          <h3>Product Highlights</h3>
          <p>{product.highlights}</p>

          <h3>Key ingredients</h3>
          <div className="ing-grid">
            {product.ingredients.map((ing) => (
              <div key={ing.name} className="ing-card">
                <img src={ing.img} alt={ing.name} />
                <p>{ing.name}</p>
              </div>
            ))}
          </div>

          <h3>How to use</h3>
          <p>{product.howToUse}</p>

          <h3
            className="faq-heading"
            onClick={() => setShowFaq((open) => !open)}
          >
            Common questions
            <span className="faq-toggle">{showFaq ? "−" : "+"}</span>
          </h3>
          {showFaq && <p>{product.faq}</p>}
        </div>
      </section>
    </>
  );
}
