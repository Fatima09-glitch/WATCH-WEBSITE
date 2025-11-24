import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "../styles/Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn , FaArrowUp} from "react-icons/fa";


const Footer = () => {
    const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  
  return (
    <footer className="footer">
      <div className="footerContent">
        <div className="footerLogo">
          <img src={logo} alt="Logo" className="footer-logo" />
          <h2>Watch</h2>
        </div>

        <div className="footerLinks">
        <Link to="/" >Home</Link>
        <Link to="/movies" >Movies</Link>
        <Link to="/Tv_Shows" >Tv Shows</Link>
        </div>

        <div className="footerSocials">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaLinkedinIn /></a>
        </div>
      </div>
       <button className="backToTop" onClick={scrollToTop} title="Back to Top">
        <FaArrowUp />
        </button>
      <div className="footerBottom">
        <p>&copy; {new Date().getFullYear()} Watch. All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
