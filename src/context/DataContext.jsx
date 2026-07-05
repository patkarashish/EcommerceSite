import axios from "axios";
import { createContext, useCallback, useContext, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
    const [data, setData] = useState();

    // Fetching Product API
    const fetchProducts = useCallback(async () => {
        try {
            const res = await axios.get("https://dummyjson.com/products?limit=100");
            const productsData = res.data.products;
            setData(productsData);
        } catch (error) {
            console.log(error);
        }
    }, []);

    const getUniqueCategory = (data, property) => {
        let newVal = data?.map((curElem) => {
            return curElem[property]
        })
        newVal = ["All",...new Set(newVal)];
        return newVal;
    };

    const categoryOnlyData = getUniqueCategory(data, "category");
    const brandOnlyData = getUniqueCategory(data, "brand");


    return (
        <DataContext.Provider value={{ data, setData, fetchProducts,categoryOnlyData,brandOnlyData }}>
            {children}
        </DataContext.Provider>
    )
}

export const getData = () => useContext(DataContext)