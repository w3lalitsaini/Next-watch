import Image from 'next/image'
import React from 'react'

const SinglePost = () => {
  return (
    <>
    <section>
        <div className="img">
            <Image src={'/public/Images/1.jpg'} alt='blog image' width={100} height={100}/>
        </div>
    </section>
    </>
  )
}

export default SinglePost