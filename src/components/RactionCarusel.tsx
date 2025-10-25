import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import img1 from "../img/Comment Card.svg";
import img2 from "../img/Comment Card2.svg";
import img3 from "../img/Comment Card4.svg";

const RactionCarusel = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    swipe: true,
    draggable: true,
    responsive: [
      {
        breakpoint: 1024, // tablet üçün
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640, // mobil üçün
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const items = [
    {
      img: img1,
    },
    {
      img: img2,
    },
    {
      img: img3,
    },
    {
      img: img1,
    },
  ];

  return (
    <div className="w-[100%] max-w-[1000px] h-[530px] ml-[40px]  mx-auto">
      <div>
        <Slider {...settings} >
          {items.map((item, index) => (
            <div key={index} style={{display: "flex" }} className="px-3  ">
              <div  className="overflow-hidden ">
               <img src={item.img} alt="" />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default RactionCarusel;
