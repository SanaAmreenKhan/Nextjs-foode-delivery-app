import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const RestaurantHeader = () => {
  const [details, setDetails] = useState();
  const pathName = usePathname();
  const router = useRouter();
  useEffect(() => {
    const storedUser = localStorage.getItem("restaurantUser");
    const user = storedUser ? JSON.parse(storedUser) : null;

    setDetails(user);

    // Redirect logic
    if (!user && pathName === "/restaurant/dashboard") {
      router.push("/restaurant");
    }

    if (user && pathName === "/restaurant") {
      router.push("/restaurant/dashboard");
    }
  }, [pathName, router]);

  const logout = () => {
    localStorage.removeItem("restaurantUser");
    router.push("/restaurant");
  };

  return (
    <div className="header-wrapper">
      <div className="logo">
        <img
          style={{ width: 100 }}
          src="https://s.tmimgcdn.com/scr/1200x627/242400/food-delivery-custom-design-logo-template_242462-original.png"
        />
      </div>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          {details && details.name ? (
            <>
              <Link href="/">Profile</Link>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <Link href="/">Login/SignUp</Link>
          )}
        </li>
      </ul>
    </div>
  );
};

export default RestaurantHeader;
