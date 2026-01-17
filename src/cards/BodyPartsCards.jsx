import React from "react";
import "./BodyPartsCards.css";

const data = [
  {
    title: "Liver Care",
    img: "../images/liver.png",
    items: ["Hepatic support", "Silymarin"],
  },
  {
    title: "Cardiac Care",
    img: "../images/cardiac.png",
    items: ["ACE/ARB", "Beta blockers"],
  },
  {
    title: "Hair Loss",
    img: "../images/hair.png",
    items: ["Minoxidil", "Nourishing oils"],
  },
  {
    title: "Kidney Care",
    img: "../images/kidney.png",
    items: ["Stone relief", "UT support"],
  },
  {
    title: "Urinary Care",
    img: "../images/urinary.png",
    items: ["UTIs", "Cranberry"],
  },
  {
    title: "Ear Condition",
    img: "../images/ear.png",
    items: ["Ear drops", "Wax removal"],
  },
];

export default function BodyPartCards() {
  return (
    <div className="grid-container">
      {data.map((card, index) => (
        <div className="card" key={index}>
          <img src={card.img} alt={card.title} className="card-img" />
          <h3 className="card-title">{card.title}</h3>
          <div className="card-tags">
            {card.items.map((tag, i) => (
              <span className="tag" key={i}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
