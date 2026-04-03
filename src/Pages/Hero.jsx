import { Outlet, Link } from "react-router";
import heroImg from "../assets/lostgoundx.jpg";

const Hero = () => {
  return (
    <section className="hero bg-base-200 min-h-screen flex items-center">
      <div className="container mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="text-left max-w-lg flex-1">
          <h1 className="text-5xl font-bold mb-6">
            Lost & Found System
          </h1>
          <p className="text-lg mb-8 text-gray-700">
            Keep track of lost items and help people find them quickly. Easy, fast, and reliable.
          </p>
          <div className="flex gap-4">
            <Link to="/login" className="btn btn-primary px-8 py-3 text-lg">
              Login
            </Link>
            <Link to="/register" className="btn btn-outline px-8 py-3 text-lg">
              Register
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-end">
          <img
            src={heroImg}
            alt="Lost and Found"
            className="w-full max-w-[700px] h-[500px] rounded-xl shadow-2xl object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;