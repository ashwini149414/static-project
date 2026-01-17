import React,{useState} from "react";
import "./Navbar.css";
import logo from "../assets/netmeds_beta_logo.svg";
import location from "../assets/location.png";
import searchIcon from "../assets/search-icon.svg";
import cartIcon from "../assets/cart-icon.svg";
import userIcon from "../assets/profileicon.svg";
import categoryIcon from "../assets/category.png";
import medIcon from "../assets/medicine.png";
import labIcon from "../assets/labtext.png";
import beautyIcon from "../assets/beauty.png";
import wellnessIcon from "../assets/wellness.png";
import healthIcon from "../assets/health.png";
import offersIcon from "../assets/offers.png";


export default function Navbar() {
   const [openDrop, setOpenDrop] = useState(false);

  return (
    <div className="main-nav">

      {/* TOP BAR */}
      <div className="topbar">
        <div className="left-section">
          <img src={logo} alt="logo" className="logo" />
          <img src={location} className="icon" />
          <span className="location-text">Deliver to Delhi, 110001</span>
        </div>

        <div className="search-container">
          <img src={searchIcon} className="search-icon" />
          <input
            type="text"
            placeholder="Search for medicines, lab tests, doctors & beauty"
          />
        </div>

        <div className="right-section">
          <img src={cartIcon} className="icon" />
          <img src={userIcon} className="icon" />
          <span className="signin">Sign In</span>
        </div>
      </div>

      {/* CATEGORY BAR */}
      <div className="category-bar">
        <div className="cat-item">
          <img src={categoryIcon} className="icon" />
          All Categories
        </div>

        <div className="cat-item">
          
          {/* MEDICINE + BIG DROPDOWN */}
<div
  className="cat-item dropdown-parent"
  onMouseEnter={() => setOpenDrop(true)}
  onMouseLeave={() => setOpenDrop(false)}
>
  <img src={medIcon} className="icon" />
  Medicine

  {openDrop && (
    <div className="dropdown-big">
      <p>Order Online</p>
      <p>All Medicines</p>
      <p>Medicines by Health Issues</p>
      <p>Medicines for Body Parts</p>
      <p>Medicines by Generic Name</p>
    </div>
  )}
</div>

        </div>


 



        <div className="cat-item">
          <img src={labIcon} className="icon" />
          Lab Tests
        </div>

        <div className="cat-item">
          <img src={beautyIcon} className="icon" />
          Beauty
        </div>

        <div className="cat-item">
          <img src={wellnessIcon} className="icon" />
          Wellness
        </div>

        <div className="cat-item">
          <img src={healthIcon} className="icon" />
          Health Corner
        </div>

        <div className="cat-item">
          <img src={offersIcon} className="icon" />
          Offers
        </div>
      </div>

    </div>
  );
}
