import "./Testimonials.css";
import { useState } from "react";

function Testimonials() {
  const reviews = [

  {
    id:1,

    name:"Sophie L.",

    role:"Returning Client",

    avatar:"S",

    review:
      "Bloom Haven turned my anniversary into something out of a film. Truly magical.",
  },

  {
    id:2,

    name:"Olivia Brown",

    role:"Event Planner",

    avatar:"O",

    review:
      "Every petal feels intentional. They don't sell flowers, they compose feelings.",
  },

  {
    id:3,

    name:"Emma Stone",

    role:"Bride",

    avatar:"E",

    review:
      "The wedding bouquet was breathtaking. Better than I imagined.",
  },

  {
    id:4,

    name:"Charlotte M.",

    role:"Luxury Client",

    avatar:"C",

    review:
      "Elegant, refined and unforgettable. The flowers felt like art.",
  },

];
const [current,setCurrent] = useState(0);
const [email,setEmail] = useState("");

const [subscribed,setSubscribed] = useState(false);
const handleSubscribe = (e) => {

  e.preventDefault();

  if(!email.trim()) return;

  setSubscribed(true);

};
  return (
    <section className="testimonials" id="about">

      <div className="leaf left-leaf"></div>
      <div className="leaf right-leaf"></div>

      <div className="container">

        <p className="testimonials-subtitle">
          KIND WORDS
        </p>

        <h2 className="testimonials-title">
          Whispered
          <span> love letters</span>
        </h2>

        <div className="testimonial-card">

          <div className="stars">
            ★★★★★
          </div>

         <p className="testimonial-text">

  "{reviews[current].review}"

</p>

          <div className="testimonial-author">

           <div className="avatar">

  {reviews[current].avatar}

</div>

            <div className="author-info">

          <h4>
  {reviews[current].name}
</h4>
              <span>
                {reviews[current].role}
              </span>

            </div>

          </div>

        </div>

      <div className="dots">

  {reviews.map((item,index)=>(

    <span

      key={item.id}

      className={
        current === index
          ? "active"
          : ""
      }

      onClick={() =>
        setCurrent(index)
      }

    />

  ))}

</div>

      </div>
{
  !subscribed ? (

    <form
      className="newsletter-form"
      onSubmit={handleSubscribe}
    >

      <input
        type="email"
        placeholder="your@email.com"
        value={email}
        onChange={(e)=>
          setEmail(e.target.value)
        }
      />

      <button type="submit">

        Subscribe

      </button>

    </form>

  ) : (

    <div className="success-message">

      <span>✓</span>

      <p>

        Thank you — a love letter is on its way ♡

      </p>

    </div>

  )
}
    </section>
  );
}

export default Testimonials;