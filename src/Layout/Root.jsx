import { Outlet } from "react-router";
import Nav from "../Components/Navbar.jsx/Nav";


const Root = () => {
    return (
        <div>
            <Nav></Nav>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;