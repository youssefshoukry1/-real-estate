import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "./MainSlider.css"; // هنضيف الاستايلات هنا

import { Navigation } from "swiper/modules";
import { projectsData } from "../../assets/assets";



export default function MainSlider() {





  return (
    <Swiper
      navigation={true}
      modules={[Navigation]}
       breakpoints={{
    320: { slidesPerView: 1.2, spaceBetween: -60 },
    480: { slidesPerView: 2, spaceBetween: -60 },
    768: { slidesPerView: 2, spaceBetween: -20 },
    1024: { slidesPerView: 5, spaceBetween: 0 },
    1280: { slidesPerView: 4, spaceBetween: 0 },
  }}

      loop={false}
    >
      {projectsData.map((project, index) => (
        <SwiperSlide key={index}>
          <div className="relative lg:w-52 w-44  mx-auto">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto object-cover rounded-lg mb-4"
              loading="lazy"
            />
            
          </div>
<div className="absolute left-0 right-0 top-5 flex justify-center">
  <div className="bg-white/20  shadow-2xl lg:w-2/4 md:w-3/4 w-28  px-4 py-2 rounded-lg text-center">
    <h2 className="lg:text-xl text-md font-semibold text-gray-800 mb-2">
      {project.title}
    </h2>
    <p className="text-gray-800 text-sm">
      {project.price} - {project.location}
    </p>
  </div>
</div>

        </SwiperSlide>
      ))}
    </Swiper>
  );
}
