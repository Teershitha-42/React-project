
import Biryani from './data/Briyani';
import Pizza from './data/Pizza';
import Burgers from './data/Burgers';
import Desserts from './data/Desserts';

import { useParams, useSearchParams } from 'react-router-dom';
import './DisplayProducts.css';

function DisplayProducts({addcart, setaddcart}) {

    const [searchParam] = useSearchParams();
    const val = searchParam.get('search');

    const { CategoryItems } = useParams();

    let data = [];

    if (CategoryItems === "Briyani") {
        data = Biryani;
    }
    else if (CategoryItems === "Pizza") {
        data = Pizza;
    }
    else if (CategoryItems === "Burgers") {
        data = Burgers;
    }
    else if (CategoryItems === "Desserts") {
        data = Desserts;
    }
    else {
        data = [...Biryani, ...Pizza, ...Burgers, ...Desserts];
    }

    
function cartitems(i) {
// Find product based on ID
    let obj = data.find((n) => n.id === i);
  // Check whether product already exists
    let exist = addcart.some((o) => o.id === obj.id);

    if (exist) {

        setaddcart(
            addcart.map((o) =>
                o.id === obj.id
            //-...o keeps all existing product details.
// quantity updates the quantity.
//o.quantity || 1 handles products that were previously saved without a quantity
                    ? { ...o, quantity: (o.quantity || 1) + 1 }
                    : o
            )
        );

        alert("Quantity increased!");

    }
    else {

        setaddcart([...addcart, { ...obj, quantity: 1 }]);

        alert("Product added successfully!");

    }
}


    return (
        <>
            <div className="food-container">

                {data.map((x) => {
                    return (
                        <div className="food-card" key={x.id}>

                            <img src={x.image} alt={x.name} />

                            <div className="food-details">
                                <h3>{x.name}</h3>
                                <h2>₹{x.price}</h2>
                                <p>{x.rating}</p>
                                <p>{x.category}</p>
                                <p>{x.description}</p>

                                <button
                                    className="add-btn"
                                    onClick={() => cartitems(x.id)}
                                >
                                    Add to Cart
                                </button>

                            </div>
                        </div>
                    );
                })}

            </div>
        </>
    );
}

export default DisplayProducts;
