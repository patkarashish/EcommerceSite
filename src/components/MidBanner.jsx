import banner from '../assets/banner.jpg'

const MidBanner = () => {

    return (
        <div className="bg-gray-100 md:py-24">
            <div className="relative max-w-7xl mx-auto md:rounded-2xl pt-28 bg-cover bg-center h-137.5 md:h-150 " style={{ backgroundPosition: "center", backgroundAttachment: "fixed", backgroundImage: `url(${banner})` }}>
                <div className="absolute inset-0 bg-black/50 md:rounded-2xl bg-opacity-50 flex items-center justify-center ">
                    <div className='text-center text-white px-4'>
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">Next-Gen Products at Your Fingertips</h1>
                        <p className="text-lg md:text-xl mb-6 ">Discover the latest tech innovations with unbeatable prices and free shipping on all orders.</p>
                        <button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 md:py-3 md:px-6 rounded-lg transition duration-300">Shop Now</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MidBanner