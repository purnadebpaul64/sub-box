import { Swiper, SwiperSlide } from "swiper/react";
import slide1 from "../assets/slide1.png";
import slide2 from "../assets/slide2.png";
import slide3 from "../assets/slide3.png";

import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper/modules";

const Slider = () => {
  return (
    <div>
      <Swiper
        pagination={{
          dynamicBullets: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img className="rounded-2xl" src={slide1} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="rounded-2xl" src={slide2} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="rounded-2xl" src={slide3} alt="" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;
