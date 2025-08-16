import Image from 'next/image'
import React from 'react'
import img1 from '../../public/Images/1.jpg'

const SinglePost = () => {
    return (
        <>
            <section className='w-full'>
                <div className="flex items-center justify-center ">
                    <Image src={img1} alt='blog image' width={100} height={100} 
                    className='w-[40vw] h-[40vh]' />
                </div>
            </section>
        </>
    )
}

export default SinglePost;