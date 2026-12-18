
import { Link, Outlet, useParams } from 'react-router-dom';
import './cart.css';
function Cart(){
    
    return(
        <>
        <div className="pro">
            <ul>
                
          <li><Link to="Briyani" className="ca">Briyani</Link></li>
          <li><Link to="Pizza" className="ca">Pizza</Link></li>
          <li><Link to="Burgers" className="ca">Burgers</Link></li>
          <li><Link to="Desserts" className="ca">Desserts</Link></li>
            </ul>
        </div>
       
        <Outlet></Outlet>
        </>
    )
}
export default Cart;