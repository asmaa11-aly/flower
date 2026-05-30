import "./Categories.css";
import { motion } from "framer-motion";
function Categories({
  setSelectedCategory,
}) {

  const categories = [
    {
      id: "01",
      name: "Roses",
      count: "24 pieces",
      filter: "ROSES",
    },

    {
      id: "02",
      name: "Tulips",
      count: "18 pieces",
      filter: "TULIPS",
    },

    {
  id:"03",
  name:"Peonies",
  count:"12 pieces",
  filter:"PEONIES",
}
,
{
  id:"04",
  name:"Luxury",
  count:"32 pieces",
  filter:"LUXURY",
}
  ];

  return (
   
<>


    <motion.section className="categories-section" id="categories"  initial={{
    opacity:0,
    y:80
  }}

  whileInView={{
    opacity:1,
    y:0
  }}

  transition={{
    duration:.8
  }}

  viewport={{
    once:true
  }}>

      <div className="container">

        <p className="categories-subtitle">
          BROWSE BY CATEGORY
        </p>

        <div className="categories-header">

          <h2>
            Find the bloom that

            <span>
              feels like you
            </span>
          </h2>

          <a href="#">
            View all →
          </a>

        </div>

        <div className="categories-list">

          {categories.map((item) => (

            <div
              key={item.id}
              className="category-row"
            onClick={() => {

  setSelectedCategory(
    item.filter
  );

  const section =
    document.getElementById(
      "featured"
    );

  section?.scrollIntoView({
    behavior:"smooth",
  });

}}
            >

              <div className="category-left">

                <span>
                  {item.id}
                </span>

                <h3>
                  {item.name}
                </h3>

              </div>

              <div className="category-right">

                <p>
                  {item.count}
                </p>

                <button>
                  →
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </motion.section>
</>   
  );

}

export default Categories;