import Seo from "../components/Seo.jsx";

const tests = [
  {
    id: 1,
    name: "Comprehensive Wellness Panel",
    price: "₹1799",
    tat: "Reports in 24 hrs",
    includes: "CBC, Vitamin D & B12, Liver, Kidney & Thyroid profile",
  },
  {
    id: 2,
    name: "Basic Health Check",
    price: "₹999",
    tat: "Reports in 24–36 hrs",
    includes: "CBC, Fasting blood sugar, Lipid profile",
  },
  {
    id: 3,
    name: "Immunity & Inflammation Panel",
    price: "₹1499",
    tat: "Reports in 24 hrs",
    includes: "CRP, Vitamin D, CBC and more",
  },
];

export default function LabTests() {
  return (
    <>
      <Seo title="Lab Tests" />
      <section className="container section">
        <h1>Lab Tests</h1>
        <p className="page-intro">
          Book at-home sample collection with partner NABL-accredited labs.
        </p>

        <div className="test-grid">
          {tests.map((t) => (
            <article key={t.id} className="test-card">
              <h2>{t.name}</h2>
              <p className="test-meta">{t.includes}</p>
              <p className="test-meta">
                {t.price} · {t.tat}
              </p>
              <button type="button" className="btn btn-outline btn-sm">
                View details
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
