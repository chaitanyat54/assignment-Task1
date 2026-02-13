export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h3>Amrutam</h3>
          <p>Holistic wellness, rooted in Ayurveda.</p>
        </div>
        <div>
          <p className="small">
            © {new Date().getFullYear()} Amrutam Pharmaceuticals
          </p>
        </div>
      </div>
    </footer>
  );
}
