import React from "react";
import "./MedicineHeader.css";


export default function MedicinesHeader() {
  return (
    <header className="med-header">
      <nav className="med-breadcrumb">
        <a href="/">Home</a><span className="med-sep">›</span>
        <a href="/medicine">Medicine</a><span className="med-sep">›</span>
        <span>Medicines for Body Parts</span>
      </nav>

      <h1 className="med-title">Medicines for Body Parts</h1>

      <p className="med-desc">
        Explore medicines and care products tailored to specific body parts—liver, heart,
        kidney, urinary tract, ear, eye, nose, skin, oral and more. Compare forms, dosages
        and trusted brands in one place.
      </p>
    </header>
  );
}
