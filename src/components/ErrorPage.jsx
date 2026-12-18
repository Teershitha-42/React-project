
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function ErrorPage(){

    const navigate=useNavigate();
    return(
        <>
        <h1>404,Not Found</h1>
       {/* <button ><Link to="/Home">GOBack</Link></button>*/}
       <button onClick={()=>{navigate("/")}}>GoBack</button>{/*go to home page because used / as home page in app.jsx*/ }
       </>
    )
}
export default ErrorPage;