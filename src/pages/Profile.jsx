import Seo from "../components/Seo.jsx";

export default function Profile() {
  return (
    <>
      <Seo title="Profile" />
      <section className="container section">
        <h1>Your Profile</h1>
        <div className="prod-card">
          <h2>Chaitanya T.</h2>
          <p>Email: chaitanya@example.com</p>
          <p>City: Pune</p>
          <h3>Recent Orders</h3>
          <ul>
            <li>Kuntal Care Hair Spa – Delivered</li>
            <li>Herbal Hair Oil – In transit</li>
          </ul>
        </div>
      </section>
    </>
  );
}
