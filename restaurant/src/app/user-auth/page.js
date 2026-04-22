"use client";
import { useState } from "react";
import CustomerHeader from "../_components/CustomerHeader";
import UserLogin from "../_components/UserLogin";
import UserSignUp from "../_components/UserSignUp";
import RestaurantFooter from "../_components/RestaurantFooter";
import { useSearchParams } from "next/navigation";

const UserAuth = () => {
  const [login, setLogin] = useState(true);

  const searchParams = useSearchParams();
  const order = searchParams.get("order"); // ✅ get ?order=true

  console.log("order flag:", order);

  return (
    <div>
      <CustomerHeader />

      <div className="container">
        <h1>{login ? "User Login" : "User Signup"}</h1>

        {login ? (
          <UserLogin redirect={order} />
        ) : (
          <UserSignUp redirect={order} />
        )}

        <button
          className="button-link"
          onClick={() => setLogin(!login)}
        >
          {login
            ? "Do not have account? Signup"
            : "Already have account ? login"}
        </button>
      </div>

      <RestaurantFooter />
    </div>
  );
};

export default UserAuth;