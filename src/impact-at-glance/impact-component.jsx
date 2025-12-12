import React from "react";
import { ImpactStyle } from "./impact-style";
import collegeImg from "./images/college.png";
import bagpackImg from "./images/bagpack.png";
import booksImg from "./images/books.png";
import peopleImg from "./images/people.png";

const ImpactAtAGlanceComponent = () => {
  return (
    <ImpactStyle>
      <div className="parent">
        <div className="top-child">
          <p className="title">
            Impact at a <span className="glance">Glance</span>
          </p>
        </div>
        <div className="mid-child">
          <div className="kid-one-one">
            <div className="sub-title-container">
            <p className="sub-title">Colleges</p>
            <p className="numbers">100+</p>
            </div>
            <img className="images" loading="lazy" src={collegeImg} alt="colleges" />
          </div>
          <div className="kid-one-two">
            <div className="sub-title-container">
            <p className="sub-title">Students</p>
            <p className="numbers">1,00,000</p>
            </div>
            <img src={bagpackImg} alt="bagpack" className="images" />
          </div>
        </div>
        <div className="last-child">
          <div className="kid-two-one">
            <div className="sub-title-container">
            <p className="sub-title">Study Materials</p>
            <p className="numbers">1000+</p>
            </div>
            <img src={booksImg} alt="books" className="images" />
          </div>
          <div className="kid-two-two">
            <div className="sub-title-container">
            <p className="sub-title">Professional Trainers</p>
            <p className="numbers">150</p>
            </div>
            <img src={peopleImg} alt="people" className="images" />
          </div>
        </div>
      </div>
    </ImpactStyle>
  );
};

export default ImpactAtAGlanceComponent;
