import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import img1 from "../img/2af94fcc694d36d187224036f0e0d546d64d4627.jpg"
import img2 from "../img/a7fa20c710ae7900b9beaa736033e6a1169fb6d4.jpg"
import img3 from "../img/d57cb4556c2a9aea6e0415fcc43c981e2bede000.png"
const ManualCarousel = () => {
  const settings = {
    dots: false, // nöqtələr gizlədildi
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
      title: "James Bond",
      desc: "Qrafik Dizayner",
    },
    {
      img: img2,
      title: "Katniss Everdeen",
      desc: "Qrafik Dizayner",
    },
    {
      img: img3,
      title: "Jack Sparrow",
      desc: "Qrafik Dizayner",
    },
    {
      img: img1,
      title: "James Bond",
      desc: "Qrafik Dizayner",
    },
  ];

  return (
    <div className="w-[100%] max-w-[1440px] ml-[-10px]  mx-auto">
      <div>
        <Slider {...settings} >
          {items.map((item, index) => (
            <div key={index} className="px-3  ">
              <div  className="  overflow-hidden ">
                <img
                  src={item.img}
                  alt={item.title}
                  style={{borderRadius: "00px 80px 0px 80px"}}
                  className="w-[330px] h-[357px]  object-cover"
                />
                <div className="p-4 text-center mr-[130px]">
                  <h3 className="text-lg font-semibold text-[#023047] , text-[24px]">
                    {item.title}
                  </h3>
                  <p className="text-[#023047] text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default ManualCarousel;
