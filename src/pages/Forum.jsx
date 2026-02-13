import Seo from "../components/Seo.jsx";

const threads = [
  {
    id: 1,
    title: "How to build a consistent night routine?",
    author: "Rohan",
    replies: 12,
  },
  {
    id: 2,
    title: "Ayurvedic tips for improving digestion after late dinners",
    author: "Sneha",
    replies: 8,
  },
  {
    id: 3,
    title: "Experiences with chyawanprash for immunity?",
    author: "Amit",
    replies: 5,
  },
];

export default function Forum() {
  return (
    <>
      <Seo title="Forum" />
      <section className="container section">
        <h1>Community Forum</h1>
        <p className="page-intro">
          Read experiences shared by the Amrutam community. This is a demo UI,
          please consult a doctor before making health decisions.
        </p>

        <div className="thread-list">
          {threads.map((t) => (
            <article key={t.id} className="thread-card">
              <p className="thread-title">{t.title}</p>
              <p className="thread-meta">
                Started by {t.author} · {t.replies} replies
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
