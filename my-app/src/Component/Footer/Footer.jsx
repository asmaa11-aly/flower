import "./Footer.css";

function Footer() {

  return (

    <footer className="footer" id="journal" >

      <div className="container">

        <div className="footer-top">

          <div>

            <h2> Bloom <span>•</span>Haven </h2>

            <p>

              Handcrafted floral stories,

              composed with care and quiet beauty.

            </p>

          </div>

          <button className="footer-btn">

            Explore Collection →

          </button>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-grid">

          <div>

            <h4>Shop</h4>

            <a href="#">Roses</a>

            <a href="#">Tulips</a>

            <a href="#">Luxury</a>

            <a href="#">Bouquets</a>

          </div>

          <div>

            <h4>Company</h4>

            <a href="#">About</a>

            <a href="#">Journal</a>

            <a href="#">Contact</a>

          </div>

          <div>

            <h4>Social</h4>

            <a href="#">Instagram</a>

            <a href="#">Pinterest</a>

            <a href="#">Facebook</a>

          </div>

          <div>

            <h4>Visit</h4>

            <p>Paris, France</p>

            <p>Mon - Sat</p>

            <p>9:00 - 18:00</p>

          </div>

        </div>

        <div className="footer-bottom">

          <p>

            © 2026 Bloom Haven by <span className="footer-author">Asmaa Aly </span>

          </p>

          <p>

            Crafted with flowers ♡

          </p>

        </div>

      </div>

    </footer>

  );
}

export default Footer;