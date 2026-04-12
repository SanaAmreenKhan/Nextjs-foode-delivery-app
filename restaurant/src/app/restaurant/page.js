"use client";
import { useState } from "react";
import ClientWrapper from "../_components/ClientWrapper";
import RestaurantHeader from "../_components/RestaurantHeader";
import './style.css'
import RestaurantFooter from "../_components/RestaurantFooter";
import RestaurantLogin from "../_components/RestaurantLogin";
import RestaurantSignUpPage from "../_components/RestaurantSignUpPage";

const Restaurant = () => {
    const [login, setLogin] = useState(true);

    return (
        <ClientWrapper>
      <div className="container">
        <RestaurantHeader/>
            <h1>Restaurant Page</h1>
            {login ? <RestaurantLogin /> : <RestaurantSignUpPage />}

            <div>
                <button className="button-link" onClick={() => setLogin(!login)}>
                    {login ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                </button>
            </div>
            </div>
            <RestaurantFooter />
        </ClientWrapper>
    );
};

export default Restaurant;
