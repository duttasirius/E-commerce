import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const delivery_fee = 10;

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);

  const [token, setToken] = useState(localStorage.getItem("token") || "");

  // ADD TO CART ------------------------------

  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error("SELECT PRODUCT SIZE");
      return null;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }
    setCartItems(cartData);

    if (token) {
      await axios.post(
        backendUrl + "/api/cart/add",
        { itemId, size },
        { headers: { token } },
      );
    } else {
      console.log(toast.error.message);
    }
  };

  // ***********************TOTAL CART COUNT ********************************************

  const getCartCount = () => {
    let totalCount = 0;

    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalCount += cartItems[items][item];
          }
        } catch (error) {
          console.log(error);
        }
      }
    }

    return totalCount;
  };

  // ************************ UPDATE QUANTITY************************
  const updateQuantity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);

    cartData[itemId][size] = quantity;

    setCartItems(cartData);

    if (token) {
      try {
        await axios.post(
          backendUrl + "/api/cart/update",
          {
            itemId,
            size,
            quantity,
          },
          { headers: { token } },
        );
      } catch (error) {
        console.log(error);
      }
    }
  };

  // ********************** TOTAL AMOUNT CALCULATION **************************
  // function calculates total cart price

  const getCartAmount = () => {
    // stores final total amount
    let totalAmount = 0;

    // loops through all product ids inside cartItems
    for (const items in cartItems) {
      // finds matching product info from products array
      let itemInfo = products.find((products) => products._id === items);

      // loops through product sizes (S, M, L etc.)
      for (const item in cartItems[items]) {
        try {
          // checks quantity is greater than 0
          if (cartItems[items][item] > 0) {
            // price × quantity
            // adds result into totalAmount
            totalAmount += itemInfo.price * cartItems[items][item];
          }
        } catch (error) {
          // catches errors if something breaks
        }
      }
    }

    // returns final cart total
    return totalAmount;
  };

  const getProductData = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getUserCart = async (token) => {
    try {
      console.log("FETCHING CART WITH TOKEN:", token);
      const response = await axios.post(
        backendUrl + "/api/cart/get",
        {},
        { headers: { token } },
      );
      console.log("CART RESPONSE:", response.data);

      if (response.data.success) {
        setCartItems(response.data.cartData);
      }
    } catch (error) {
      console.log("CART ERROR:", error);
    }
  };

  useEffect(() => {
    getProductData();
  }, []);

  useEffect(() => {
    console.log("TOKEN:", token);
    if (token) {
      getUserCart(token);
    }
  }, [token]);

  // Add this to see live state
  useEffect(() => {
    console.log("PRODUCTS:", products.length);
    console.log("CART ITEMS:", cartItems);
  }, [products, cartItems]);

  const value = {
    products,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addToCart,
    updateQuantity,
    getCartCount,
    getCartAmount,
    backendUrl,
    token,
    setToken,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
