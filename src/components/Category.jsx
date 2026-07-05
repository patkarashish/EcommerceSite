import { useNavigate } from "react-router-dom";
import { getData } from "../context/DataContext"


const Category = () => {

    const {data} = getData();
    const navigate = useNavigate();

      const getUniqueCategory = (data, property) => {
        let newVal = data?.map((curElem) => {
            return curElem[property]
        })
        newVal = [...new Set(newVal)];
        return newVal;
    };

    const categoryOnlyData = getUniqueCategory(data, "category");

    return (
        <div className="flex gap-5 items-center justify-around  bg-gray-800 py-8 ">
            <div className="flex flex-wrap gap-4  w-full mx-auto items-center justify-center md:justify-around px-7 py-4 ">
                {categoryOnlyData?.map((item) => (
                    <div key={item} >
                        <button onClick={() => navigate(`/category/${item}`)} className="bg-linear-to-r uppercase  from-red-500 to-purple-500 rounded-md cursor-pointer mt-2 text-white text-sm  px-3 py-1">{item}</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Category