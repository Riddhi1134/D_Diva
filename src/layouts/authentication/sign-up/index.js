
// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// // @mui material components
// import Card from "@mui/material/Card";

// // Material Dashboard components
// import MDBox from "components/MDBox";
// import MDTypography from "components/MDTypography";
// import MDInput from "components/MDInput";
// import MDButton from "components/MDButton";

// // Layout
// import BasicLayout from "layouts/authentication/components/BasicLayout";

// // Image
// import bgImage from "assets/images/bg-sign-in-basic.jpeg";

// import axios from "axios";

// function SignUp() {
//   const navigate = useNavigate();

//   // ======================
//   // STATE
//   // ======================
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [phone, setPhone] = useState("");

//   // ======================
//   // SIGNUP HANDLER
//   // ======================
//   const handleSignup = async (e) => {
//     e.preventDefault(); // 🔥 prevents page refresh issue

//     try {
//       const res = await axios.post("http://localhost:8000/api/signup", {
//         name,
//         email,
//         password,
//         phone,
//       });

//       alert(res.data.message || "Signup successful");

//       // redirect to sign in page
//       navigate("/authentication/sign-in");

//     } catch (error) {
//       console.log(error);
//       alert(error.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <BasicLayout image={bgImage}>
//       <Card>
//         <MDBox pt={4} pb={3} px={3}>

//           {/* FORM */}
//           <MDBox component="form" onSubmit={handleSignup}>

//             {/* NAME */}
//             <MDBox mb={2}>
//               <MDInput
//                 type="text"
//                 label="Name"
//                 fullWidth
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//               />
//             </MDBox>

//             {/* EMAIL */}
//             <MDBox mb={2}>
//               <MDInput
//                 type="email"
//                 label="Email"
//                 fullWidth
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </MDBox>

//             {/* PASSWORD */}
//             <MDBox mb={2}>
//               <MDInput
//                 type="password"
//                 label="Password"
//                 fullWidth
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </MDBox>

//             {/* PHONE */}
//             <MDBox mb={2}>
//               <MDInput
//                 type="text"
//                 label="Phone Number"
//                 fullWidth
//                 value={phone}   // 🔥 VERY IMPORTANT FIX
//                 onChange={(e) => setPhone(e.target.value)}
//               />
//             </MDBox>

//             {/* BUTTON */}
//             <MDBox mt={4} mb={1}>
//               <MDButton
//                 variant="gradient"
//                 color="info"
//                 fullWidth
//                 type="submit"   // 🔥 IMPORTANT: form submit
//               >
//                 Sign Up
//               </MDButton>
//             </MDBox>

//             {/* SIGN IN LINK */}
//             <MDBox mt={3} textAlign="center">
//               <MDTypography variant="button">
//                 Already have an account?{" "}
//                 <MDTypography
//                   component={Link}
//                   to="/authentication/sign-in"
//                   variant="button"
//                   color="info"
//                   fontWeight="medium"
//                 >
//                   Sign in
//                 </MDTypography>
//               </MDTypography>
//             </MDBox>

//           </MDBox>
//         </MDBox>
//       </Card>
//     </BasicLayout>
//   );
// }

// export default SignUp;


import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// @mui material components
import Card from "@mui/material/Card";

// Material Dashboard components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";

// Layout
import BasicLayout from "layouts/authentication/components/BasicLayout";

// Image
import bgImage from "assets/images/bg-sign-in-basic.jpeg";

import axios from "axios";

function SignUp() {
  const navigate = useNavigate();

  // STATE
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  // SIGNUP HANDLER
  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8000/api/auth/signup", // ✅ FIXED ROUTE
        {
          name,
          email,
          password,
          phone,
        }
      );

      alert(res.data.message || "Signup successful");

      // redirect
      navigate("/authentication/sign-in");
    } catch (error) {
      console.log("SIGNUP ERROR:", error.response?.data || error.message);

      alert(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <BasicLayout image={bgImage}>
      <Card>
        <MDBox pt={4} pb={3} px={3}>
          <MDBox component="form" onSubmit={handleSignup}>
            
            {/* NAME */}
            <MDBox mb={2}>
              <MDInput
                type="text"
                label="Name"
                fullWidth
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </MDBox>

            {/* EMAIL */}
            <MDBox mb={2}>
              <MDInput
                type="email"
                label="Email"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </MDBox>

            {/* PASSWORD */}
            <MDBox mb={2}>
              <MDInput
                type="password"
                label="Password"
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </MDBox>

            {/* PHONE */}
            <MDBox mb={2}>
              <MDInput
                type="text"
                label="Phone Number"
                fullWidth
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </MDBox>

            {/* BUTTON */}
            <MDBox mt={4} mb={1}>
              <MDButton
                variant="gradient"
                color="info"
                fullWidth
                type="submit"
              >
                Sign Up
              </MDButton>
            </MDBox>

            {/* SIGN IN LINK */}
            <MDBox mt={3} textAlign="center">
              <MDTypography variant="button">
                Already have an account?{" "}
                <MDTypography
                  component={Link}
                  to="/authentication/sign-in"
                  variant="button"
                  color="info"
                  fontWeight="medium"
                >
                  Sign in
                </MDTypography>
              </MDTypography>
            </MDBox>

          </MDBox>
        </MDBox>
      </Card>
    </BasicLayout>
  );
}

export default SignUp;