"use client";
import { useEffect, useState } from "react";
import CustomerHeader from "../_components/CustomerHeader";
import { DELIVERY_CHARGES, TAX } from "../lib/constant";
import { usePathname, useRouter } from "next/navigation";
import RestaurantFooter from "../_components/RestaurantFooter";

const Page = () => {
  const [cartStorage, setCartStorage] = useState([]);
  const router = useRouter();
  const pathname = usePathname();

  // ✅ Load cart safely
  useEffect(() => {
    alert("useEffect called");
    const data = localStorage.getItem("cart");
    if (data) {
      setCartStorage(JSON.parse(data));
    }
  }, []);

  // ✅ Correct total calculation
  const total = cartStorage.reduce((sum, item) => sum + item.price, 0);

  // ✅ Remove from cart
  const removeFromCart = (id) => {
    const updatedCart = cartStorage.filter((item) => item._id !== id);
    setCartStorage(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // ✅ Order logic (safe localStorage)
  const orderNow = () => {
    const user = typeof window !== "undefined" && localStorage.getItem("user");

    if (user) {
      router.push("/order");
    } else {
      router.push("/user-auth?order=true");
    }
  };

  return (
    <div>
      <CustomerHeader />

      <div className="food-list-wrapper">
        {cartStorage.length > 0 ? (
          cartStorage.map((item) => (
            <div key={item._id} className="list-item">
              <div className="list-item-block-1">
                <img style={{ width: 100 }} src={item.img_path} />
              </div>

              <div className="list-item-block-2">
                <div>{item.name}</div>
                <div className="description">{item.description}</div>

                <button onClick={() => removeFromCart(item._id)}>
                  Remove From Cart
                </button>
              </div>

              <div className="list-item-block-3">Price: {item.price}</div>
            </div>
          ))
        ) : (
          <h1>No Food Items for this Restaurant</h1>
        )}
      </div>

      <div className="total-wrapper">
        <div className="block-1">
          <div className="row">
            <span>Food Charges : </span>
            <span>{total}</span>
          </div>

          <div className="row">
            <span>Tax : </span>
            <span>{(total * TAX) / 100}</span>
          </div>

          <div className="row">
            <span>Delivery Charges : </span>
            <span>{DELIVERY_CHARGES}</span>
          </div>

          <div className="row">
            <span>Total Amount : </span>
            <span>{total + DELIVERY_CHARGES + (total * TAX) / 100}</span>
          </div>
        </div>

        <div className="block-2">
          <button onClick={orderNow}>Order Now</button>
        </div>
      </div>

      <RestaurantFooter />
    </div>
  );
};

export default Page;
