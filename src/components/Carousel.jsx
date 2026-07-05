import { useEffect } from "react"
import { getData } from "../context/DataContext"
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import Category from "./Category";
import "swiper/css";
import "swiper/css/pagination";

const Carousel = () => {

    const { data, fetchProducts } = getData();
    console.log(data)

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts])



    return (
        <div >

            <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                loop={true}
                slidesPerView={1}
            >
                {data?.slice(0, 7)?.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="bg-linear-to-r from-[#0f2c89] via-[#302b63] to-[#23253e] -z-10">
                            <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-8 px-5 min-h-screen">
                                <div className="md:space-y-6 space-y-3">
                                    <h3 className="text-red-500 font-semibold font-sans text-sm">
                                        Powering Your World with the best Electronics
                                    </h3>

                                    <h1 className="text-white md:text-4xl text-xl uppercase md:line-clamp-3 line-clamp-2 w-full md:max-w-125 font-bold ">
                                        {item.title}
                                    </h1>

                                    <p className="w-full md:max-w-125 line-clamp-3 text-gray-400 pr-7 ">{item.description}</p>

                                    <button className="bg-linear-to-r from-red-500 to-purple-500 rounded-md cursor-pointer mt-2 text-white px-3 py-1">Shop Now</button>
                                </div>

                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="w-64 sm:w-72 md:w-137.5 max-w-full bg-white rounded-full hover:scale-105 transition-all shadow-2xl shadow-red-400 "
                                />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <Category />
            


        </div>
    )
}

export default Carousel