import "./Footer.css";
import { FaFacebookF, FaTwitter, FaGoogle, FaYoutube, FaInstagram, FaArrowUp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p><span>Address:</span> P-38, Villa Complex, Ground Floor,<br />Wathoda, Nagpur 440034. (MS)</p>
          <p><span>Customer Care No:</span> +91-9175483126</p>
          <p><span>Email:</span> info@ddps24.in</p>
          <p><span>Office Timing:</span> 10:00(AM) to 6:00(PM)</p>
          <p><span>Lunch Timing:</span> 1:00(PM) to 2:00(PM)</p>
        </div>

        {/* CENTER */}
        <div className="footer-col center">
          <h4>About Our Company</h4>
          <p>
            Delight Dreams is a networking company which aims at providing
            low cost products to their customers.
          </p>
          <p>
            It is possible by eliminating the profits of the middlemen
            and by providing the products directly from the manufacturers.
          </p>

          <div className="social-icons">
            <FaFacebookF />
            <FaTwitter />
            <FaGoogle />
            <FaYoutube />
            <FaInstagram />
          </div>
        </div>

        {/* RIGHT */}
        <div className="footer-col">
          <h4>Why Delight Dreams ?</h4>
          <p>The Company will develop unique solution as well as services.</p>
          <p>Provide One stop solution to client.</p>
          <p>Offer an opportunity to everyone to realize his/her potential.</p>
          <p>Become undisputed leader in every segment.</p>
          <p>Help the weaker sections of the society to rise.</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>
          Privacy Policy &nbsp; Terms of use &nbsp; Disclaimer &nbsp; Refund Policy
        </p>
        <p>
          Copyright ©2025 All rights reserved | ❤️ Se DD
        </p>

        <div className="scroll-top">
          <FaArrowUp />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
