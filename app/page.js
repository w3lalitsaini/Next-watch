"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import img3 from "../public/Images/3.jpg"
import Button from './components/Button/Button'
import Slider from './components/slider/Slide'
import Featured from './components/featureCart/Featured'
import { FaShippingFast, FaUndo } from "react-icons/fa";
import { CiCreditCard1 } from "react-icons/ci";
import { RiCustomerService2Fill } from "react-icons/ri";
import CelebSlide from './components/slider/CelebritySlider'
import BlogSlide from './components/slider/BlogSlider'

const page = () => {

  return (
    <>
      <main>
        <section className="flex items-center justify-center flex-col md:flex-row bg-white text-black">
          <div className="px-4 py-8 md:px-20 md:w-1/2 flex flex-col items-start gap-4">
            <h1 className='text-5xl font-semibold text-blue-600'>Latest Watch Collection</h1>
            <p className='text-lg'>Raymond Weil's emblematic collection, nabucco, makes a strong come
              back this year.</p>
            <Button name="Explore" />
          </div>
          <div className="img">
            <Image src={img3} alt='Hero_image' width={650} height={500} />
          </div>
        </section>

        <section className="flex flex-col items-center justify-center py-10">
          <div>
            <h1 className='text-center text-3xl font-semibold'>Our Categories</h1>
            <p className='text-center text-xl'>See Our Best Latest Collection</p>
          </div>

          <Slider />
        </section>

        <section>
          <Featured />
        </section>

        <section className='md:h-[70vh] h-[50vh] w-full bg-hero bg-cover bg-no-repeat bg-center 
        flex items-center'>
          <div className="bg-black p-10 md:p-20 w-full h-full bg-opacity-50">
            <div className="flex flex-col items-start gap-4">
              <p>Exclusive Offer -10% Off This Week</p>
              <h1 className='text-4xl font-bold text-violet-600'>Designer Collection</h1>
              <p>Raymond Weil's emblematic collection, nabucco, makes a strong comeback this year.</p>
              <Button name="SHOP COLLECTION" className="bg-white border-white" />
            </div>
          </div>
        </section>

        <section className='bg-foreground text-background p-8 w-full'>
          <div className="flex flex-col md:justify-center md:flex-row border border-gray-500 rounded-xl p-8 ">
            <div className=" flex items-center justify-start md:justify-center gap-2 border-b md:p-4 p-2 
            md:border-r border-gray-500 w-full md:border-b-0">
              <div className="p-4 bg-violet-400 rounded-full text-xl"><FaShippingFast /></div>
              <div className="contant">
                <h1 className='text-lg'>
                  FREE SHIPPING
                </h1>
                <p className='text-sm'>On all orders over ₹500.00</p>
              </div>
            </div>
            <div className=" flex items-center justify-start md:justify-center gap-2 p-2 md:p-4 border-b
             md:border-r border-gray-500 w-full md:border-b-0">
              <div className="p-4 bg-violet-400 rounded-full text-xl"><CiCreditCard1 /></div>
              <div className="contant">
                <h1 className='text-lg'>

                  100% PAYMENT SECURE
                </h1>
                <p className='text-sm'>WE ensure secure payment</p>
              </div>
            </div>
            <div className=" flex items-center justify-start md:justify-center gap-2 md:p-4 border-b p-2
             md:border-r border-gray-500 w-full md:border-b-0">
              <div className="p-4 bg-violet-400 rounded-full text-xl">< FaUndo /></div>
              <div className="contant">
                <h1 className='text-lg'>
                  30 DAYS RETURN GUARANTEE
                </h1>
                <p className='text-sm'>30-days free return policy</p>
              </div>
            </div>
            <div className=" flex items-center justify-start md:justify-center gap-2 p-2 md:p-4 w-full">
              <div className="p-4 bg-violet-400 rounded-full text-xl"><RiCustomerService2Fill /></div>
              <div className="contant">
                <h1 className='text-lg'>
                  24/7 SUPPORT
                </h1>
                <p className='text-sm'>Dedicated support</p>
              </div>
            </div>
          </div>
        </section>

        <section className='my-10'>
          <div>
            <h1 className='text-center text-3xl font-semibold'>Our Celebs</h1>
            <p className='text-center text-xl'>Our Wall of Fame</p>
          </div>

          <CelebSlide />
        </section>

        <section className='py-10 bg-foreground text-background'>
          <div>
            <h1 className='text-center text-3xl font-semibold'>Our Latest News & Blog</h1>
            <p className='text-center text-xl'>See where we are what doing</p>
          </div>

          <BlogSlide />
        </section>



      </main>
    </>
  )
}

export default page