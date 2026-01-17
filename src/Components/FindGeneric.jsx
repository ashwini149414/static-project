import React, { useState } from "react";
import "./FindGeneric.css";
import netmedsLogo from "../assets/netmeds-logo.png";


function FindGeneric() {
  return (
    <div className="generic-page">
      <p className="breadcrumb">
        <span>Home</span> › <span>Medicine</span> ›{" "}
        <span className="active">Find Medicines by Generic Name</span>
      </p>

      <h1>Find Medicines by Generic Name</h1>

      <div className="search-box">
        <input type="text" placeholder="Search generics..." />
      </div>

      <p className="description">
        Looking for <b>generic medicines</b> online? At Netmeds, you can quickly
        find medicines by their generic name and discover safe, effective, and
        affordable alternatives to branded drugs.
      </p>

      {/* WHY CHOOSE GENERIC */}
<div className="why-generic">
  <h2>Why Choose Generic Medicines?</h2>
  <ul>
    <li>
      <b>Affordable:</b> Generic drugs usually cost 30–80% less than branded versions.
    </li>
    <li>
      <b>Safe & Approved:</b> Approved by India’s drug regulatory authorities for quality and safety.
    </li>
    <li>
      <b>Same Effectiveness:</b> Contains the same active ingredients as branded medicines.
    </li>
    <li>
      <b>Wide Availability:</b> Covers most therapeutic categories — from pain relief to chronic care.
    </li>
  </ul>
</div>

<hr />

{/* FAQ SECTION */}
<div className="faq-generic">
  <h2>Frequently Asked Questions</h2>

  <details>
    <summary>What are generic medicines?</summary>
    <p>
      Generic medicines are drugs sold under their chemical or medical name
      rather than a brand name. They contain the same active ingredients as
      branded medicines.
    </p>
  </details>

  <details>
    <summary>Are generic medicines safe?</summary>
    <p>
      Yes. Generic medicines are approved by regulatory authorities and meet the
      same quality, safety, and effectiveness standards as branded medicines.
    </p>
  </details>

  <details>
    <summary>Why are generics cheaper?</summary>
    <p>
      Generic medicines are cheaper because manufacturers do not spend on brand
      marketing and research, reducing overall cost.
    </p>
  </details>
</div>
    
    {/* NETMEDS TRUST INFO */}
<div className="netmeds-info">
  <div className="netmeds-info-inner">
    <img
      src="/netmeds-logo.png"
      alt="Netmeds"
      className="netmeds-logo"
    />

    <p>
      <b>Netmeds.com</b> is one of India’s most trusted pharmacies,
      dispensing quality medicines at reasonable prices to millions
      of happy customers – PAN India.
    </p>
  </div>
</div>

    </div>
  );
}

export default FindGeneric;
