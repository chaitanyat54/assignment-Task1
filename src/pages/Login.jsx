import Seo from "../components/Seo.jsx";

export default function Login() {
  return (
    <>
      <Seo title="Login" />
      <section className="container section">
        <h1>Login</h1>
        <form className="form">
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <button className="btn btn-primary" type="button">
            Login
          </button>
        </form>
      </section>
    </>
  );
}
