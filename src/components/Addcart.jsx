
import './Addcart.css';

function Addcart({ addcart, setaddcart }) {

    function increase(id) {
        setaddcart(addcart.map((x) =>
            x.id === id
                ? { ...x, quantity: (x.quantity || 1) + 1 }
                : x
        ));
    }

    function decrease(id) {
        setaddcart(addcart.map((x) =>
            x.id === id
                ? { ...x, quantity: Math.max(1, (x.quantity || 1) - 1) }
                : x
        ));
    }

    function deleteItem(id) {
        setaddcart(addcart.filter((x) => x.id !== id));
    }

    const totalItems = addcart.reduce(
        (total, x) => total + (x.quantity || 1), 0
    );

    const grandTotal = addcart.reduce(
        (total, x) => total + Number(x.price) * (x.quantity || 1), 0
    );

    return (
        <div className="cart-page">

            <h1 className="cart-heading">Your Shopping Cart</h1>

            {addcart.length === 0 ? (

                <div className="empty-cart">
                    <h2>Your cart is empty!</h2>
                    <p>Add some delicious food to get started.</p>
                </div>

            ) : (

                <div className="cart-layout">

                    {/* LEFT SIDE - CART PRODUCTS */}

                    <div className="cart-left">

                        <h2 className="section-heading">
                            Cart Items ({totalItems})
                        </h2>

                        {addcart.map((x) => (

                            <div className="cart-product" key={x.id}>

                                <img
                                    className="cart-product-image"
                                    src={x.image}
                                    alt={x.name}
                                />

                                <div className="cart-product-info">

                                    <h3>{x.name}</h3>

                                    <p className="cart-category">
                                        {x.category}
                                    </p>

                                    <p className="cart-rating">
                                        ⭐ {x.rating}
                                    </p>

                                    <p className="cart-description">
                                        {x.description}
                                    </p>

                                    <button
                                        className="cart-delete"
                                        onClick={() => deleteItem(x.id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                                <div className="cart-product-action">

                                    <h3>₹{x.price}</h3>

                                    <div className="quantity-control">

                                        <button
                                            onClick={() => decrease(x.id)}
                                            disabled={(x.quantity || 1) === 1}
                                        >
                                            −
                                        </button>

                                        <span>{x.quantity || 1}</span>

                                        <button onClick={() => increase(x.id)}>
                                            +
                                        </button>

                                    </div>

                                    <p className="product-total">
                                        ₹{Number(x.price) * (x.quantity || 1)}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>


                    {/* RIGHT SIDE - ORDER SUMMARY */}

                    <div className="cart-right">

                        <div className="summary-card">

                            <h2>Order Summary</h2>

                            <div className="summary-row">
                                <span>Total Items</span>
                                <span>{totalItems}</span>
                            </div>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{grandTotal}</span>
                            </div>

                            <div className="summary-row">
                                <span>Delivery Charges</span>
                                <span className="free">FREE</span>
                            </div>

                            <hr />

                            <div className="summary-total">
                                <h3>Grand Total</h3>
                                <h2>₹{grandTotal}</h2>
                            </div>

                            <button
                                className="checkout-btn"
                                onClick={() => alert("Checkout coming soon!")}
                            >
                                Proceed to Checkout
                            </button>

                            <p className="delivery-note">
                                Delicious food is just a few steps away!
                            </p>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Addcart;
