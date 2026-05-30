import "./Navbar.css";
import { useEffect, useState } from "react";
import CartDrawer from "../CartDrawer/CartDrawer";
function Navbar({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
const cartCount = cart.reduce((total, item) => total + item.quantity,0);
  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
console.log(scrolled);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);
  return (
    <>
    <nav  className={`navbar-custom ${scrolled ? "navbar-scrolled" : ""}`}>

      <div className="container">

        <div className="navbar-wrapper">

          {/* Logo */}

          <div className="logo">
            Bloom <span>•</span> Haven
          </div>

          {/* Links */}

          <ul className="nav-links">

            <li>
              <a href="#shop">Shop</a>
            </li>

            <li>
              <a href="#categories">Categories</a>
            </li>

            <li>
              <a href="#about">About</a>
            </li>

            <li>
              <a href="#journal">Journal</a>
            </li>

          </ul>

          {/* Right Side */}

          <div className="navbar-actions">

        

          <button className="bag-btn" onClick={() => setIsCartDrawerOpen(true)}>
              <span className="bag-icon">
                👜
              </span>

        Bag ({cartCount})

            </button>

          </div>

        </div>

      </div>

    </nav>
    

 <CartDrawer
  isOpen={isCartDrawerOpen}
  onClose={() =>
    setIsCartDrawerOpen(false)
  }

  cart={cart}

  increaseQuantity={
    increaseQuantity
  }

  decreaseQuantity={
    decreaseQuantity
  }

  removeItem={removeItem}
/>


     </>
  );
}

export default Navbar;