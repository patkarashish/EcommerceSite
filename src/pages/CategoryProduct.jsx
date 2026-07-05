import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft } from 'lucide-react';
import ProductView from "../components/ProductView";
import Loading from '../assets/Loading.mp4'

const CategoryProduct = () => {

    const [searchData, setSearchData] = useState([]);
    const navigate = useNavigate();

    const params = useParams();
    const category = params.category;
    console.log(category);

    useEffect(() => {
        const getFilterData = async () => {
            try {
                const res = await axios.get(`https://dummyjson.com/products/category/${category}`);
                const data = res.data;
                setSearchData(data.products);
            } catch (error) {
                console.log(error)
            }
        }


        getFilterData();
        window.scrollTo(0,0)
    }, [category])



    return (
        <div>
            {
                searchData.length > 0 ? (
                    <div className='max-w-6xl mx-auto mt-10 mb-10 px-4'>
                        <button onClick={() => navigate('/')} className='bg-gray-800 mb-5 text-white px-3 py-1 rounded-md cursor-pointer flex gap-1 items-center'><ChevronLeft /> Back</button>
                        {
                            searchData.map((product, index) => {
                                return <ProductView key={index} product={product} />
                            })
                        }
                    </div>
                ) : (
                    <div className='flex items-center justify-center h-100'>
                        <video muted autoPlay loop>
                            <source src={Loading} type='video/webm' />
                        </video>
                    </div>
                )
            }
        </div>
    )
}

export default CategoryProduct