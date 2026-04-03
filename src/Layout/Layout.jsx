import { Outlet, Link } from "react-router";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

const Layout = () => {
  return (
    <div>
       <Navbar></Navbar>
      
      {/* This is where pages will render */}
      <Outlet />

    <Footer></Footer>
    </div>
  );
};

export default Layout;