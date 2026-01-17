import React, { useRef } from "react";
import "./BodyParts.css";

import urinary from "../assets/images/urinary.png";
import ear from "../assets/images/ear.png";
import eye from "../assets/images/eyeimg.png";
import nasal from "../assets/images/nasal.png";
import skin from "../assets/images/skin.png";
import oral from "../assets/images/oral.png";
import liver from "../assets/images/oral.png";
import hairs from "../assets/images/oral.png";
import kidney from "../assets/images/oral.png";



const bodyParts = [
  { img: urinary, title: "Urinary Care" },
  { img: ear, title: "Ear Condition" },
  { img: eye, title: "Eye Condition" },
  { img: nasal, title: "Nasal Congestion" },
  { img: skin, title: "Skin Infection" },
  { img: oral, title: "Oral Care" },
  { img: liver, title: "liver Care" },
  { img: hairs, title: "hairs Care" },
  { img: kidney, title: "kidney Care" },

];

const BodyParts = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -250,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 250,
      behavior: "smooth",
    });
  };

  return (
    <div className="bodyparts-container">
      <h2>For your Body Parts</h2>

      <div className="carousel-wrapper">
        <button className="arrow left" onClick={scrollLeft}>
          ❮
        </button>

        <div className="bodyparts-slider" ref={sliderRef}>
          {bodyParts.map((item, index) => (
            <div className="bodypart-card" key={index}>
              <div className="image-box">
                <img src={item.img} alt={item.title} />
              </div>
              <p>{item.title}</p>
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={scrollRight}>
          ❯
        </button>
      </div>
    </div>
  );
};

export default BodyParts;
