import React, { useState } from "react";
import Button from "../Button/Button";
import data from "@/public/Data/feature";
import Link from "next/link";
import Image from "next/image";

const Featured = () => {
    const [product, setProduct] = useState("best");
    const [activeButton, setActiveButton] = useState("best"); // Active button state

    const handleButtonClick = (category) => {
        setProduct(category);
        setActiveButton(category);
    };

    const feature = data.filter((post) => post.feature.includes(product));

    return (
        <section className="flex flex-col items-center justify-center gap-8 bg-foreground py-10 px-5">
            <div className="text-background">
                <h1 className="text-center text-3xl font-semibold">
                    Universal Timekeepers of the world
                </h1>
                <p className="text-center text-xl">Latest Watches You Can't Resist!</p>
            </div>

            {/* Button Section */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex items-center gap-4">
                    <Button
                        name="Best Selling"
                        onClick={() => handleButtonClick("best")}
                        className={activeButton === "best" ? "bg-blue-500 text-white" : "bg-gray-200 text-black"}
                    />
                    <Button
                        name="Featured"
                        onClick={() => handleButtonClick("featured")}
                        className={activeButton === "featured" ? "bg-blue-500 text-white" : "bg-gray-200 text-black"}
                    />
                </div>
                <div className="flex items-center gap-4">
                    <Button
                        name="On Sale"
                        onClick={() => handleButtonClick("sale")}
                        className={activeButton === "sale" ? "bg-blue-500 text-white" : "bg-gray-200 text-black"}
                    />
                    <Button
                        name="New Arrivals"
                        onClick={() => handleButtonClick("new")}
                        className={activeButton === "new" ? "bg-blue-500 text-white" : "bg-gray-200 text-black"}
                    />
                </div>
            </div>

            {/* Products Section */}
            <div className="w-fit flex flex-wrap items-center gap-3 justify-evenly">
                {feature.map((item, index) => (
                    <Link href={"/"} key={index} className="bg-blue-200 w-72 h-72 p-5 rounded-lg mb-6">
                        <div className="flex flex-col justify-between">
                            <div className="flex items-center justify-center h-full w-full">
                                <Image
                                    src={item.img}
                                    alt="Watch_img"
                                    width={100}
                                    height={100}
                                    className="object-fill w-auto h-52"
                                />
                            </div>
                            <div className="flex items-end justify-between w-full">
                                <div className="text-blue-600 font-bold">
                                    <h1>{item.title}</h1>
                                    <h1>{item.model}</h1>
                                </div>
                                <div className="text-emerald-600 font-bold">
                                    <h1>₹{item.price}/-</h1>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default Featured;
