import Seo from "../components/Seo.jsx";

const doctors = [
  {
    id: 1,
    name: "Dr. Meera Kulkarni",
    speciality: "Skin, lifestyle & stress",
    experience: "8+ years experience",
    location: "Pune · Online",
    languages: "English, Hindi, Marathi",
  },
  {
    id: 2,
    name: "Dr. Arjun Mishra",
    speciality: "Digestive health & immunity",
    experience: "10+ years experience",
    location: "Bengaluru · Online",
    languages: "English, Hindi",
  },
  {
    id: 3,
    name: "Dr. Riya Sen",
    speciality: "Women wellness & PCOS",
    experience: "6+ years experience",
    location: "Delhi · Online",
    languages: "English, Hindi, Bengali",
  },
];

export default function FindDoctors() {
  return (
    <>
      <Seo title="Find Doctors" />
      <section className="container section">
        <h1>Find Doctors</h1>
        <p className="page-intro">
          Book a consultation with certified Ayurvedic practitioners for skin,
          digestion, stress and women wellness concerns.
        </p>

        <div className="doc-grid">
          {doctors.map((d) => (
            <article key={d.id} className="doc-card">
              <div className="doc-card-top">
                <div className="doc-avatar">🧑‍⚕️</div>
                <div>
                  <h2>{d.name}</h2>
                  <p className="doc-speciality">{d.speciality}</p>
                </div>
              </div>
              <p className="doc-meta">{d.experience}</p>
              <p className="doc-meta">{d.location}</p>
              <p className="doc-lang">Languages: {d.languages}</p>
              <button type="button" className="btn btn-primary btn-sm">
                Book appointment
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
