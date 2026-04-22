'use client'
import CustomerHeader from "@/app/_components/CustomerHeader"
import { useParams, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

const Page = (props) => {
    const params = useParams();
    const searchParams = useSearchParams();

    const name = params.name; // kfc
    const id = searchParams.get("id"); // actual MongoDB id
    console.log(name, id)
    const [restaurantDetails, setRestaurantDetails] = useState([]);
    const [foodItems, setFoodItems] = useState([])
    const [cartData, setCartData] = useState();
    const [cartStorage, setCartStorage] = useState([]);
    const [cartIds, setCartIds] = useState([])
    const [removeCartData, setRemoveCartData] = useState(null)

    console.log(cartIds);

    useEffect(() => {
        const data = localStorage.getItem("cart");

        if (data) {
            const parsed = JSON.parse(data);
            setCartStorage(parsed);

            // ✅ set cart ids
            setCartIds(parsed.map((item) => item._id));
        }
        loadRestaurantDetails()
    }, []);

    const loadRestaurantDetails = async () => {
        let response = await fetch("http://localhost:3000/api/customers/" + id)
        response = await response.json();
        if (response.success) {
            setRestaurantDetails(response.details)
            setFoodItems(response.foodItems)
        }

    }
    const addToCart = (item) => {
        const updatedIds = [...cartIds, item._id]; // ✅ new array
        setCartIds(updatedIds);

        setCartData(item);
        setRemoveCartData(null);
    };

    const removeFromCart = (id) => {
        setRemoveCartData(id);
        var localIds = cartIds.filter(item => item != id);
        setCartData()
        setCartIds(localIds)
    }
    return (
        <div>
            <CustomerHeader cartData={cartData} removeCartData={removeCartData} />
            <div className="restaurant-page-banner">
                <h1>{decodeURI(name)}</h1>
            </div>
            <div className="details-wrapper">
                <h4>Contact : {restaurantDetails?.contact}</h4>
                <h4>City:{restaurantDetails?.city}</h4>
                <h4>Address:{restaurantDetails?.address}</h4>
                <h4>Email:{restaurantDetails?.email}</h4>
            </div>
            <div className="food-list-wrapper">
                {
                    foodItems?.length > 0 ? foodItems.map((item) => (
                        <div className="list-item">
                            <div><img style={{ width: 100 }} src={item.img_path} /></div>

                            <div>
                                <div>{item.name}</div>
                                <div>{item.price}</div>
                                <div className="description">{item.description}</div>
                                {
                                    cartIds.includes(item._id) ?
                                        <button onClick={() => removeFromCart(item._id)} >Remove From Cart</button>
                                        : <button onClick={() => addToCart(item)}>Add to Cart</button>

                                }

                            </div>

                        </div>
                    ))
                        : <h1>No Food Items for this Restaurant</h1>
                }
            </div>
        </div>
    )
}

export default Page