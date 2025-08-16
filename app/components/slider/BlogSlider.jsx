import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Link from 'next/link';
import Image from 'next/image';
import { FaArrowAltCircleRight, FaArrowAltCircleLeft } from "react-icons/fa";
import { useRef } from "react";
import Button from '../Button/Button';
import Blogs from '@/public/Data/Blog';

const BlogSlide = () => {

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
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        arrows: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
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
            <div className="flex flex-col-reverse md:flex-col w-full relative ">
                <div className="w-full flex items-center justify-center md:justify-end gap-8 md:pr-36 
        mt-6 md:mt-0  md:pb-6 text-4xl">
                    <FaArrowAltCircleLeft onClick={previous} className='cursor-pointer' />
                    <FaArrowAltCircleRight onClick={next} className='cursor-pointer' />
                </div>
                <div className="w-11/12 m-auto">
                    <Slider ref={slider => { sliderRef = slider; }} {...settings}>
                        {
                            Blogs.map((item, index) => {
                                return (
                                    <Link href={"/"} key={index} className="bg-foreground w-full md:w-full 
                                    rounded-lg border border-zinc-400 overflow-hidden">
                                        <div className="h-full flex flex-col items-center justify-between
                                         content-between">
                                            <div className="flex items-center justify-center w-full 
                                            overflow-hidden h-48">
                                                <Image src={item.image} alt='Watch_img' height={200}
                                                    width={200} className='w-full h-full' />
                                            </div>
                                            <div className="flex flex-col justify-between text-start p-4 pb-1
                                            h-48">
                                                <h1 className='text-blue-600 text-lg font-bold'>
                                                    {item.title}
                                                </h1>
                                                <p>{item.description}</p>
                                                <Button name="Read More.." />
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

export default BlogSlide