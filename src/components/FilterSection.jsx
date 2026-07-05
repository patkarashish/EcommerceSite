import { getData } from "../context/DataContext"


const FilterSection = ({ setSearch, brand, category, priceRange, setPriceRange, handleCategoryChange, handleBrandChange, filteredBrands,
    resetFilters }) => {


    const { categoryOnlyData } = getData();

    return (
        <div className="bg-gray-100 mt-10 p-4 rounded-md h-max hidden md:block">
            <input
                type="text"
                placeholder="Search..."
                className="bg-white rounded-md border-gray-400 border-2 px-2 py-1"
                onChange={(e) => setSearch(e.target.value)} />

            {/* category only data */}
            <h1 className="text-xl font-bold mt-5">Category</h1>
            <div className="flex flex-col gap-2 mt-3">
                {
                    categoryOnlyData?.map((item, index) => {
                        return <div key={`${item}-${index}`} className="flex gap-2 ">
                            <input type="checkbox" name={item} checked={category === item} value={item} onChange={handleCategoryChange} />
                            <button className="uppercase cursor-pointer">{item}</button>
                        </div>
                    })
                }
            </div>

            {/* category only data */}
            <h1 className="text-xl font-bold mt-5">Brand</h1>
            <select name="" id="" value={brand} onChange={handleBrandChange} className="bg-white  w-full border-2 border-gray-400 mt-3 rounded">
                {
                    filteredBrands?.map((item, index) => {
                        return <option key={`${item}-${index}`} value={item} >{item}</option>
                    })
                }
            </select>

            {/* price range */}
            <h1 className="text-xl font-bold mt-5">Price Range</h1>
            <div className="flex flex-col gap-2 mt-2">
                <label>
                    Price: ${priceRange[0]} - ${priceRange[1]}
                </label>

                <input
                    type="range"
                    min="1"
                    max="5000"
                    value={priceRange[1]}
                    onChange={(e) =>
                        setPriceRange([0, Number(e.target.value)])
                    }
                />
            </div>

            <button onClick={resetFilters} className="bg-red-600 hover:bg-red-700 px-3 py-1 mt-5 cursor-pointer rounded-md text-white ">Reset Filter</button>
        </div>
    )
}

export default FilterSection

