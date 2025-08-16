import Image from 'next/image';
import React from 'react'
import { FaRegHeart, FaAngleDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import Link from 'next/link';
import data from '@/public/Data/feature';

const page = () => {


  const Product = data.filter((post) => post.feature)

  return (
    <>
      <section className='md:flex border-t border-stone-400 overflow-y-auto h-[89vh]'>

        <div className="Shop_filters bg-foreground text-black md:w-1/2 lg:w-1/3 bg-violet-200 p-4">
          <h1 className='text-2xl font-semibold'>Filters</h1>
          <div className="border-t border-stone-400 my-4">
            <div className="filter_name flex items-center justify-between text-lg p-2 shadow 
            rounded-b-md cursor-pointer">
              <p className=''>Category</p>
              <FaAngleDown />
            </div>
            <div className="flex flex-col items-start gap-1 p-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" name="" id="All_Watches" />
                <label htmlFor="All_Watches">All</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="" id="Adventure" />
                <label htmlFor="Adventure">Adventure Watches</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="" id="Luxury" />
                <label htmlFor="Luxury">Luxury Watches</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="" id="Smart_Bands" />
                <label htmlFor="Smart_Bands">Smart Bands</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="" id="Smart" />
                <label htmlFor="Smart">Smart Watches</label>
              </div>
            </div>
          </div>
          <div className="border-t border-stone-400 ">
            <div className="filter_name flex items-center justify-between text-lg p-2 shadow 
          rounded-b-md cursor-pointer">
              <p className=''>Price</p>
              <FaAngleDown />
            </div>
            <div className="flex flex-col items-start gap-1 p-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" name="" id="0_500" />
                <label htmlFor="0_500">₹0 - ₹500</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="" id="500_1000" />
                <label htmlFor="500_1000">₹500 - ₹1000 ₹ </label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="" id="1000_2000" />
                <label htmlFor="1000_2000">1000₹ - 2000₹</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="" id="2000_above" />
                <label htmlFor="2000_above">2000₹ Above</label>
              </div>
            </div>
          </div>
        </div>


        <div className="Shop_Products bg-foreground w-full p-10 flex flex-wrap items-center
         justify-center gap-2 md:justify-center lg:justify-between overflow-auto">
          {
            Product.map((item, index) => (
              <li key={index} className='w-64 md:w-72 lg:w-60 bg-blue-200 relative rounded-md mb-10
              hover:scale-x-105 duration-700'>
                <Link href={"/"} className="w-full flex flex-col items-center justify-center">
                  <div className="absolute top-3 flex items-center justify-between px-3 w-full">
                    <FaRegHeart className='text-2xl text-stone-800 hover:text-white' />
                    <IoCartOutline className='text-2xl text-stone-800 hover:text-white' />
                  </div>
                  <div className="product_image pt-3">
                    <Image src={item.img}
                      alt="Watch"
                      width={100}
                      height={100}
                      className='h-52 w-full object-fill' />
                  </div>
                  <div className="product_details w-full px-3 pb-3">
                    <h1 className='font-semibold text-blue-600'>{item.title}</h1>
                    <div className="flex items-center justify-between w-full">
                      <p className=' text-blue-600'>{item.model}</p>
                      <p className='text-emerald-600'>₹{item.price} -/</p>
                    </div>
                  </div>
                </Link>
              </li>
            ))
          }

        </div>

      </section>
    </>
  )
}

export default page