import { useState } from "react";
import products from "../../data/Products";
import "./Featured.css";
import { motion } from "framer-motion";
function Featured({
  addToCart,
  selectedCategory,
  setSelectedCategory,
}){

 

  const [searchTerm, setSearchTerm] =useState("");
const [favorites, setFavorites] = useState([]);
const [selectedProduct, setSelectedProduct] =useState(null);
const [quantity, setQuantity] = useState(1);

  const filteredProducts = products.filter((product) => {

    const matchesCategory =
      selectedCategory === "ALL"
        ? true
        : product.category.toUpperCase() ===
          selectedCategory;

    const matchesSearch =
      product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });
const toggleFavorite = (id) => {

  if (favorites.includes(id)) {

    setFavorites(
      favorites.filter(
        item => item !== id
      )
    );

  } else {

    setFavorites([
      ...favorites,
      id
    ]);

  }

};
  return (

    <section className="featured-section"  id="categories">

      <div className="container">

        <p className="featured-subtitle">
          FEATURED COLLECTION
        </p>

        <h2 className="featured-title">
          This week's <span>favourites</span>
        </h2>

        <p className="featured-desc">
          A small, considered edit of bouquets composed
          with the season's most beautiful stems.
        </p>

        {/* Search + Filters */}

        <div className="featured-top">

          <input
            type="text"
            placeholder="Search bouquets..."
            className="search-input"
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />

          <div className="filters">

            <button
              className={
                selectedCategory === "ALL"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setSelectedCategory("ALL")
              }
            >
              ALL
            </button>

            <button
              className={
                selectedCategory === "ROSES"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setSelectedCategory("ROSES")
              }
            >
              ROSES
            </button>

            <button
              className={
                selectedCategory === "TULIPS"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setSelectedCategory("TULIPS")
              }
            >
              TULIPS
            </button>

            <button
              className={
                selectedCategory === "PEONIES"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setSelectedCategory("PEONIES")
              }
            >
              PEONIES
            </button>
            

          </div>

        </div>

        {/* Products */}

        <div className="row g-4">

          {filteredProducts.map((product) => (

            <motion.div   key={product.id} className="col-lg-4 col-md-6"
               initial={{
    opacity:0,
    y:50
  }}

  whileInView={{
    opacity:1,
    y:0
  }}

  transition={{
    duration:.5,
    delay:product.id * 0.1
  }}

  viewport={{
    once:true
  }}
>


            

              <div className="product-card">
<div className="card-top">

  <span className="category-badge">
    {product.category}
  </span>

  <button
    className="heart-btn"
    onClick={() =>
      toggleFavorite(product.id)
    }
  >

    {favorites.includes(product.id)
      ? "❤"
      : "♡"}

  </button>

</div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />

    
      <div className="product-footer">

  <div className="product-info">

    <h3 className="product-name">{product.name}</h3>
  

</div>
     <span className="price">${product.price}</span>
  </div>

                
                
                <div className="quick-view">

  <button
    className="quick-view-btn"
   onClick={() => {
  setSelectedProduct(product);
  setQuantity(1);
}}
  >

    👁 QUICK VIEW

  </button>

  <button
  className="plus-btn"
  onClick={() =>
    addToCart(product, 1)
  }
>
  +
</button>

</div>

              </div>

            </motion.div>

          ))}

        </div>
{selectedProduct && (
  <div
    className="product-modal-overlay"
    onClick={() => setSelectedProduct(null)}
  >

    <div
      className="product-modal"
      onClick={(e) => e.stopPropagation()}
    >

      <div className="modal-image">

        <img
          src={selectedProduct.image}
          alt={selectedProduct.name}
        />

      </div>

      <div className="modal-content">

        <button
          className="close-btn"
          onClick={() => setSelectedProduct(null)}
        >
          ✕
        </button>

        <span className="modal-category">
          {selectedProduct.category}
        </span>

        <h2>
          {selectedProduct.name}
        </h2>

        <div className="stars">
          ★★★★★
        </div>

        <p className="modal-description">
          Handcrafted bouquet created with premium seasonal flowers.
        </p>

        <h3 className="modal-price">
          ${selectedProduct.price}
        </h3>

       <div className="modal-actions">

 <div className="quantity-box">

  <button
    className="qty-btn"
    onClick={() =>
      setQuantity(quantity > 1 ? quantity - 1 : 1)
    }
  >
    -
  </button>

  <span>{quantity}</span>

  <button
    className="qty-btn"
    onClick={() =>
      setQuantity(quantity + 1)
    }
  >
    +
  </button>

</div>

  <button
    className="add-bag-btn"
   onClick={() => addToCart(selectedProduct, quantity)
}
  >
    ADD TO BAG
  </button>

</div>

      </div>

    </div>

  </div>

)}
      </div>

    </section>
  );
}

export default Featured;