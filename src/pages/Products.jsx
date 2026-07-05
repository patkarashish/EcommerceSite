import { useEffect, useState } from "react";
import { getData } from "../context/DataContext"
import FilterSection from "../components/FilterSection";
import Loading from '../assets/Loading.mp4'
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import Lottie from 'lottie-react';
import notfound from '../assets/notfound.json'
import MobileFilter from "../components/MobileFilter";

const Products = () => {

  const { data, fetchProducts } = getData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [openFilter,setOpenFilter] = useState(false)

  useEffect(() => {
    fetchProducts();
    window.scrollTo(0, 0);
  }, [fetchProducts]);

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setBrand("All");
    setPage(1);
    setOpenFilter(false);
  };

  const handleBrandChange = (e) => {
    setBrand(e.target.value);
    setPage(1);
    setOpenFilter(false);
  };

  const [page, setPage] = useState(1);

  const handlePageChange = (selectedPage) => {
    setPage(selectedPage);
    window.scrollTo(0, 0);
  };

  const filterData = data?.filter((item) => item.title.toLowerCase().includes(search.toLowerCase())
    && (category === "All" || item.category === category)
    && (brand === "All" || item.brand === brand)
    && item.price >= priceRange[0] && item.price <= priceRange[1]
  )

  const filteredBrands =
    category === "All"
      ? ["All", ...new Set(data?.map((item) => item.brand))]
      : [
        "All",
        ...new Set(
          data
            ?.filter((item) => item.category === category)
            .map((item) => item.brand)
        ),
      ];

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, 5000]);
  };

  if (!data) {
    <div className="flex items-center justify-center h-100">
      <video muted autoPlay loop>
        <source src={Loading} type="video/webm" className="bg-transparent" />
      </video>
    </div>
  };

  const dynamicPage = Math.ceil(filterData?.length / 8);

  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 mb-10">
          <MobileFilter openFilter={openFilter} setOpenFilter={setOpenFilter} search={search} setSearch={setSearch} brand={brand} setBrand={setBrand} priceRange={priceRange} setCategory={setCategory} category={category} setPriceRange={setPriceRange} handleCategoryChange={handleCategoryChange} handleBrandChange={handleBrandChange} filteredBrands={filteredBrands}
                    resetFilters={resetFilters}/>
        {
          filterData?.length > 0
            ? (
              <>
                <div className="flex gap-8">
                  <FilterSection search={search} setSearch={setSearch} brand={brand} setBrand={setBrand} priceRange={priceRange} setCategory={setCategory} category={category} setPriceRange={setPriceRange} handleCategoryChange={handleCategoryChange} handleBrandChange={handleBrandChange} filteredBrands={filteredBrands}
                    resetFilters={resetFilters} />
                  {
                    filterData?.length > 0
                      ? (<div className="flex flex-col items-center justify-center">
                        <div className="grid grid-cols-2 md:grid-cols-4  md:gap-7 gap-2 mt-5 ">
                          {
                            filterData?.slice(page * 8 - 8, page * 8).map((product) => {
                              return <ProductCard key={product.id} product={product} />
                            })
                          }
                        </div>
                        <Pagination handlePageChange={handlePageChange} page={page} dynamicPage={dynamicPage} />
                      </div>)
                      : (
                        <div className="flex justify-center items-center md:h-150 md:w-225">
                          <Lottie animationData={notfound} classID='w-[500px]' />
                        </div>
                      )
                  }

                </div>

              </>
            ) : (
              <div className="text-center mt-10">
                <h2 className="text-2xl font-semibold">
                  No Products Found
                </h2>
              </div>
            )
        }
      </div>

    </div>
  )
}

export default Products