import "./CartDrawer.css";

function CartDrawer({
  isOpen,
  onClose,
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
})
{
  const totalPieces = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0
  );

  return (
    <>
      <div
        className={`drawer-overlay ${
          isOpen ? "show" : ""
        }`}
        onClick={onClose}
      />

      <div
        className={`cart-drawer ${
          isOpen ? "open" : ""
        }`}
      >

        <div className="drawer-header">

          <div>

            <h2>Your Bag</h2>

            <p>
              {totalPieces} PIECES
            </p>

          </div>

          <button
            className="close-drawer"
            onClick={onClose}
          >
            ✕
          </button>

        </div>

        <div className="drawer-body">

          {cart.length === 0 ? (

            <p className="empty-cart">
              Your bag is empty
            </p>

          ) : (

            cart.map((item) => (

              <div
                key={item.id}
                className="cart-item"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">

                  <h4>
                    {item.name}
                  </h4>

                  <p>
                    {item.category}
                  </p>

                  <div className="cart-qty">

                    <button
  onClick={() =>
    decreaseQuantity(item.id)
  }
>
  -
</button>

<span>
  {item.quantity}
</span>

<button
  onClick={() =>
    increaseQuantity(item.id)
  }
>
  +
</button>

                  </div>

                </div>

                <div className="cart-item-right">

                  <span>

                    $

                    {item.price *
                      item.quantity}

                  </span>

                 <button
  onClick={() =>
    removeItem(item.id)
  }
>
  Remove
</button>

                </div>

              </div>

            ))

          )}

        </div>

        <div className="cart-footer">

          <div className="subtotal">

            <span>
              Subtotal
            </span>

            <span>
              ${subtotal}
            </span>

          </div>

          <button
            className="checkout-btn"
          >
            CHECKOUT
          </button>

        </div>

      </div>
    </>
  );
}

export default CartDrawer;