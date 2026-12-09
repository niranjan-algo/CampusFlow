import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";
function Navbar(){
return(
         <nav className="flex justify-between items-center p-4 bg-amber-500">
            <div className="flex gap-20">
            <Link to="/">
            <img src={logo} alt="CampusFlow" className="h-15 pl-10 pt-5 "  />
            </Link>
           <p className="pt-7">
                <Link to="/login" className="font-bold">Login</Link>
            </p>
            <p className="pt-7">
                <Link to="/register" className="font-bold">Register</Link>
                </p>
                <p className="font-bold pt-7">products</p>
            </div>
        </nav>
    );
}
export default Navbar;