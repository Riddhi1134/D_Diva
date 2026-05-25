// import { useEffect } from "react";

// const Logout = () => {
//   useEffect(() => {
//     localStorage.removeItem("isLoggedIn");
//     localStorage.removeItem("user");

//     window.location.href = "/authentication/sign-in";
//   }, []);

//   return null;
// };

// export default Logout;

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear auth data
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    localStorage.removeItem("token"); // if you use token

    // Redirect without reload
    navigate("/authentication/sign-in");
  }, [navigate]);

  return null;
};

export default Logout;