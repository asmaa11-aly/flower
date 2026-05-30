import { useState } from "react";
import Navbar from "./Component/Navbar/Navbar";
import Hero from "./Component/Hero/Hero";
import Featured from "./Component/Featured/Featured";
import Categories from "./Component/Categories/Categories";
import BestSellers from "./Component/BestSellers/BestSellers";
import Testimonial from "./Component/Testimonials/Testimonials";
import Footer from "./Component/Footer/Footer";
function App() {

  const [cart, setCart] = useState([]);
const [selectedCategory, setSelectedCategory] =useState("ALL");
  const addToCart = (
    product,
    quantity = 1
  ) => {

    setCart((prev) => {

      const existingItem = prev.find(
        (item) =>
          item.id === product.id
      );

      if (existingItem) {

        return prev.map((item) =>

          item.id === product.id

            ? {
                ...item,
                quantity:
                  item.quantity +
                  quantity,
              }

            : item

        );

      }

      return [

        ...prev,

        {
          ...product,
          quantity,
        },

      ];

    });

  };
  const increaseQuantity = (id) => {

  setCart((prev) =>

    prev.map((item) =>

      item.id === id

        ? {
            ...item,
            quantity:
              item.quantity + 1,
          }

        : item

    )

  );

};
const decreaseQuantity = (id) => {

  setCart((prev) =>

    prev
      .map((item) =>

        item.id === id

          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }

          : item

      )

      .filter(
        (item) =>
          item.quantity > 0
      )

  );

};
const removeItem = (id) => {

  setCart((prev) =>

    prev.filter(
      (item) =>
        item.id !== id
    )

  );

};

  return (
    <>
      <Navbar
  cart={cart}
  increaseQuantity={increaseQuantity}
  decreaseQuantity={decreaseQuantity}
  removeItem={removeItem}
/>

      <Hero />

    <Featured
  addToCart={addToCart}
  selectedCategory={selectedCategory}
  setSelectedCategory={
    setSelectedCategory
  }
/>
     <Categories
  setSelectedCategory={
    setSelectedCategory
  }
/>
      <BestSellers />
      <Testimonial />
      <Footer />
    </>
  );
}

export default App;