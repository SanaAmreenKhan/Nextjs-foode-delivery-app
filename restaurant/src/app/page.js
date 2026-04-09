import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
        <div className="main-page-banner">
        <h1>Food Delivery App</h1>
        {/* <div className="input-wrapper">
          <input type="text" value={selectedLocation}
            onClick={() => setShowLocation(true)}
            className="select-input" placeholder="Select Place" />
          <ul className="location-list">
            {
              showLocation && locations.map((item) => (
                <li onClick={() => handleListItem(item)}>{item}</li>
              ))
            }
          </ul>

          <input type="text" className="search-input" 
          onChange={(event)=> loadRestaurants({restaurant:event.target.value})}
          placeholder="Enter food or restaurant name" />
        </div> */}
      </div>
      {/* <div className="restaurant-list-container">
        {
          restaurants.map((item) => (
            <div onClick={()=>router.push('explore/'+item.name+"?id="+item._id)} className="restaurant-wrapper">
              <div className="heading-wrapper">
                <h3>{item.name}</h3>
                <h5>Contact:{item.contact}</h5>
              </div>
              <div className="address-wrapper">
                <div>{item.city},</div>
                <div className="address"> {item.address}, Email: {item.email}</div>

                </div>
            </div>
          ))
        }
      </div> */}
    </main>
  );
}
