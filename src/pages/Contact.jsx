import Seo from "../components/Seo.jsx";

export default function Contact() {
  return (
    <>
      <Seo title="Contact" />
      <section className="container section">
        <h1>Contact Us</h1>
        <form className="form">
          <div className="form-group">
            <label>Name</label>
            <input placeholder="Your name" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="4" placeholder="Your message" />
          </div>
          <button className="btn btn-primary" type="button">
            Submit
          </button>
        </form>
      </section>
    </>
  );
}
