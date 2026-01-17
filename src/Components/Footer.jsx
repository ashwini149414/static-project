import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-sections">

        {/* COMPANY */}
        <div className="footer-column">
          <h3>COMPANY</h3>
          <p>About Netmeds</p>
          <p>Career</p>
          <p>Sitemap</p>
        </div>

        {/* POLICIES */}
        <div className="footer-column">
          <h3>OUR POLICIES</h3>
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
          <p>Fees & Payments Policy</p>
          <p>Shipping & Delivery Policy</p>
          <p>Return, Refund & Cancellation Policy</p>
          <p>Editorial Policy</p>
          <p>Caution Notice</p>
        </div>

        {/* SHOPPING */}
        <div className="footer-column">
          <h3>SHOPPING</h3>
          <p>Medicines A To Z</p>
          <p>Shop By Categories</p>
          <p>Offers / Coupons</p>
          <p>FAQs</p>
          <p>Contact Us</p>
        </div>

        {/* SOCIAL */}
        <div className="footer-column">
          <h3>SOCIAL</h3>
          <p>Facebook</p>
          <p>Twitter</p>
          <p>LinkedIn</p>
          <p>Youtube</p>
          <p>Instagram</p>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-column newsletter">
          <h3>SUBSCRIBE TO OUR NEWSLETTER</h3>
          <p className="newsletter-text">
            Get a free subscription to our health and fitness tip and stay tuned
            to our latest offers
          </p>

          <div className="newsletter-input">
            <input type="text" placeholder="enter your email address" />
            <button>→</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>#MadeInIndia © 2025 Netmeds Marketplace Ltd</p>
      </div>
    </footer>
  );
}
