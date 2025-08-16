import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Link from 'next/link';
import Image from 'next/image';
import { FaArrowAltCircleRight, FaArrowAltCircleLeft } from "react-icons/fa";
import { useRef } from "react";
import Celeb from '@/public/Data/Celeb';

const CelebSlide = () => {

  let sliderRef = useRef(null);
  const next = () => {
    sliderRef.slickNext();
  };
  const previous = () => {
    sliderRef.slickPrev();
  };

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 870,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          initialSlide: 2
        }
      },
      {
        breakpoint: 670,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <>
      <div className="flex flex-col-reverse md:flex-col items-center justify-center w-full relative ">
        <div className="w-full flex items-center justify-center md:justify-end gap-8 md:pr-36 
        mt-6 md:mt-0  md:pb-6 text-4xl">
          <FaArrowAltCircleLeft onClick={previous} className='cursor-pointer' />
          <FaArrowAltCircleRight onClick={next} className='cursor-pointer' />
        </div>
        <div className="w-11/12 m-auto">
          <Slider ref={slider => { sliderRef = slider; }} {...settings}>
            {
              Celeb.map((item, index) => {
                return (
                  <Link href={"/"} key={index} className="bg-foreground w-80 md:w-48 h-64 rounded-lg">
                    <div className="h-full flex flex-col items-center justify-between">
                      <div className="flex items-center justify-center h-full">
                        <Image src={item.image} alt='Watch_img' height={200} width={200} className='w-full' />
                      </div>
                      <div className="text-center">
                        <h1 className='text-blue-600 text-lg font-bold'>{item.title}</h1>
                      </div>
                    </div>
                  </Link>
                )
              })
            }
          </Slider>
        </div>
      </div>
    </>
  )
}

export default CelebSlide