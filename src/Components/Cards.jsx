import React from "react";
import "./Cards.css";

import liver from "../assets/images/liver.png";
import cardiac from "../assets/images/cardiac.png";
import hairs from "../assets/images/hairs.png";
import kidney from "../assets/images/kidney.png";
import urinary from "../assets/images/urinary.png";
import ear from "../assets/images/ear.png";
import eye from "../assets/images/eyeimg.png";
import nasal from "../assets/images/nasal.png";
import skin from "../assets/images/skin.png";
import oral from "../assets/images/oral.png";

export default function Cards() {
  const items = [
    { title: "Liver Care", img: liver },
    { title: "Cardiac Care", img: cardiac },
    { title: "Hair Loss", img: hairs },
    { title: "Kidney Care", img: kidney },
    { title: "Urinary Care", img: urinary },
    { title: "Ear Condition", img: ear },
    { title: "Eye Checkup", img: eye },
    { title: "Nasal Spray", img: nasal },
    { title: "Skin Care", img: skin },
    { title: "Dental Care", img: oral },
  ];

  return (
    <div className="cards-container">
      {items.map((item, index) => (
        <div key={index} className="card">
          <img src={item.img} alt={item.title} />
          <h4>{item.title}</h4>
        </div>
      ))}
    </div>
  );
}
