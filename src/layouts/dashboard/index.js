// /* eslint-disable react/prop-types */
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import PropTypes from "prop-types";

// import Grid from "@mui/material/Grid";
// import Card from "@mui/material/Card";
// import Typography from "@mui/material/Typography";
// import CircularProgress from "@mui/material/CircularProgress";
// import Avatar from "@mui/material/Avatar";
// import Stack from "@mui/material/Stack";
// import Box from "@mui/material/Box";
// import Chip from "@mui/material/Chip";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";

// import {
//   Chart as ChartJS,
//   ArcElement,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import { Line, Doughnut } from "react-chartjs-2";

// import MDBox from "components/MDBox";
// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import DashboardNavbar from "examples/Navbars/DashboardNavbar";

// import Inventory2Icon from "@mui/icons-material/Inventory2";
// import CategoryIcon from "@mui/icons-material/Category";
// import BrandingWatermarkIcon from "@mui/icons-material/BrandingWatermark";
// import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
// import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
// import PeopleAltIcon from "@mui/icons-material/PeopleAlt";

// import { globalStyles, COLORS, sx } from "assets/theme/luxuryTheme";

// ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

// const DASHBOARD_API = "http://localhost:8000/api/dashboard/stats";
// const ORDERS_API    = "http://localhost:8000/api/orders";
// const USERS_API     = "http://localhost:8000/api/auth/users";

// const statusColorMap = {
//   Delivered: "status-completed",
//   Shipped: "status-active",
//   Pending: "status-pending",
//   Cancelled: "status-cancelled",
// };

// // ── Stat Card ──
// function StatCard({ title, value, icon, gradient }) {
//   return (
//     <Card sx={{ position: "relative", overflow: "hidden", borderRadius: "24px", background: gradient, color: "#fff", p: 3, minHeight: 148, boxShadow: "0 10px 30px rgba(0,0,0,0.10)" }}>
//       <MDBox display="flex" justifyContent="space-between" alignItems="flex-start" position="relative" zIndex={2}>
//         <div>
//           <Typography sx={{ opacity: 0.85, fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#fff", fontFamily: "'Poppins',sans-serif" }}>
//             {title}
//           </Typography>
//           <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 40, fontWeight: 700, color: "#fff", lineHeight: 1.1, mt: 0.5 }}>
//             {value}
//           </Typography>
//         </div>
//         <Avatar sx={{ width: 54, height: 54, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
//           {icon}
//         </Avatar>
//       </MDBox>
//       {/* Decorative circles */}
//       <Box sx={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.08)", top: -35, right: -35 }} />
//       <Box sx={{ position: "absolute", width: 70, height: 70, borderRadius: "50%", background: "rgba(255,255,255,0.06)", bottom: -20, right: 25 }} />
//     </Card>
//   );
// }

// StatCard.propTypes = {
//   title: PropTypes.string.isRequired,
//   value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
//   icon: PropTypes.node.isRequired,
//   gradient: PropTypes.string.isRequired,
// };

// export default function Dashboard() {
//   const [stats, setStats]   = useState(null);
//   const [orders, setOrders] = useState([]);
//   const [users, setUsers]   = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchAll = async () => {
//       try {
//         setLoading(true);
//         const [sRes, oRes, uRes] = await Promise.all([
//           axios.get(DASHBOARD_API),
//           axios.get(ORDERS_API),
//           axios.get(USERS_API),
//         ]);
//         setStats(sRes.data);
//         setOrders(oRes.data.orders || []);
//         setUsers(uRes.data.users || []);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAll();
//   }, []);

//   // ── Charts ──
//   const lineData = {
//     labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
//     datasets: [
//       { label: "Products", data: [4, 8, 5, 10, 7, stats?.totalProducts || 0], borderColor: COLORS.crimson, backgroundColor: "rgba(139,30,63,0.10)", tension: 0.4, fill: true },
//       { label: "Orders",   data: [1, 4, 6, 8, 10, stats?.totalOrders || 0],   borderColor: COLORS.gold,   backgroundColor: "rgba(212,175,55,0.10)",  tension: 0.4 },
//     ],
//   };

//   const donutData = {
//     labels: ["Products", "Brands", "Categories"],
//     datasets: [{ data: [stats?.totalProducts || 0, stats?.totalBrands || 0, stats?.totalCategories || 0], backgroundColor: [COLORS.crimson, COLORS.gold, "#2563EB"], borderWidth: 0 }],
//   };

//   const recentOrders = orders.slice(0, 8);

//   return (
//     <DashboardLayout>
//       <DashboardNavbar />
//       <style>{globalStyles}</style>

//       <MDBox py={3} px={{ xs: 1, sm: 2, md: 3 }}>

//         {/* ── Hero Welcome Card ── */}
//         <Card sx={{ borderRadius: "28px", p: 4, mb: 4, background: "linear-gradient(135deg,#8b1e3f,#c43d67)", color: "#fff", boxShadow: "0 12px 30px rgba(0,0,0,0.14)" }}>
//           <Grid container alignItems="center" spacing={2}>
//             <Grid item xs={12} md={8}>
//               <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 44, fontWeight: 700, color: "#fff" }}>
//                 Welcome Back, Admin 👋
//               </Typography>
//               <Typography sx={{ fontFamily: "'Poppins',sans-serif", color: "rgba(255,255,255,0.8)", fontSize: 14, mt: 1 }}>
//                 Monitor your luxury saree store — orders, users, products and analytics in one place.
//               </Typography>
//               <Stack direction="row" spacing={5} mt={3}>
//                 {[["totalProducts", "Products"], ["totalOrders", "Orders"]].map(([key, label]) => (
//                   <Box key={key}>
//                     <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 38, fontWeight: 700, color: "#fff" }}>
//                       {stats?.[key] ?? 0}
//                     </Typography>
//                     <Typography sx={{ fontFamily: "'Poppins',sans-serif", color: "rgba(255,255,255,0.75)", fontSize: 13 }}>
//                       {label}
//                     </Typography>
//                   </Box>
//                 ))}
//               </Stack>
//             </Grid>
//             <Grid item xs={12} md={4} textAlign="center">
//               <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="admin" style={{ width: 130, opacity: 0.9 }} />
//             </Grid>
//           </Grid>
//         </Card>

//         {/* ── Loading ── */}
//         {loading ? (
//           <MDBox display="flex" flexDirection="column" alignItems="center" py={10} gap={2}>
//             <CircularProgress sx={{ color: COLORS.crimson }} />
//             <span style={{ fontFamily: "'Poppins',sans-serif", color: "#666", fontWeight: 500 }}>Loading dashboard…</span>
//           </MDBox>
//         ) : (
//           <>
//             {/* ── Stat Cards ── */}
//             <Grid container spacing={3} mb={4}>
//               {[
//                 { title: "Revenue",    value: `₹${stats?.revenue || 0}`,       icon: <CurrencyRupeeIcon />,      gradient: "linear-gradient(135deg,#8b1e3f,#c43d67)" },
//                 { title: "Products",   value: stats?.totalProducts || 0,        icon: <Inventory2Icon />,         gradient: "linear-gradient(135deg,#111827,#374151)" },
//                 { title: "Brands",     value: stats?.totalBrands || 0,          icon: <BrandingWatermarkIcon />,  gradient: "linear-gradient(135deg,#d4af37,#f4d03f)" },
//                 { title: "Categories", value: stats?.totalCategories || 0,      icon: <CategoryIcon />,           gradient: "linear-gradient(135deg,#2563EB,#60A5FA)" },
//                 { title: "Orders",     value: stats?.totalOrders || 0,          icon: <ShoppingBagIcon />,        gradient: "linear-gradient(135deg,#0f766e,#14b8a6)" },
//                 { title: "Users",      value: users.length,                     icon: <PeopleAltIcon />,          gradient: "linear-gradient(135deg,#4c1d95,#7c3aed)" },
//               ].map((s) => (
//                 <Grid item xs={12} sm={6} md={4} lg={2} key={s.title}>
//                   <StatCard {...s} />
//                 </Grid>
//               ))}
//             </Grid>

//             {/* ── Charts ── */}
//             <Grid container spacing={3} mb={4}>
//               <Grid item xs={12} md={8}>
//                 <Card sx={{ p: 3, borderRadius: "24px", height: "100%", border: "1px solid #f1e7dd", boxShadow: "0 6px 20px rgba(0,0,0,0.04)" }}>
//                   <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//                     <div>
//                       <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: "#1d1d1d" }}>Sales Analytics</Typography>
//                       <Typography sx={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#888" }}>Monthly products & order trends</Typography>
//                     </div>
//                     <Chip label="Live" sx={{ background: COLORS.gold, color: "#111", fontWeight: 700, borderRadius: "8px", fontFamily: "'Poppins',sans-serif" }} />
//                   </MDBox>
//                   <Line data={lineData} />
//                 </Card>
//               </Grid>

//               <Grid item xs={12} md={4}>
//                 <Card sx={{ p: 3, borderRadius: "24px", height: "100%", border: "1px solid #f1e7dd", boxShadow: "0 6px 20px rgba(0,0,0,0.04)" }}>
//                   <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: "#1d1d1d", mb: 3 }}>Store Overview</Typography>
//                   <Box sx={{ maxWidth: 220, mx: "auto" }}>
//                     <Doughnut data={donutData} />
//                   </Box>
//                   <MDBox mt={3} display="flex" flexDirection="column" gap={1.5}>
//                     {[["Products", COLORS.crimson, stats?.totalProducts], ["Brands", COLORS.gold, stats?.totalBrands], ["Categories", "#2563EB", stats?.totalCategories]].map(([label, color, val]) => (
//                       <MDBox key={label} display="flex" justifyContent="space-between" alignItems="center">
//                         <MDBox display="flex" alignItems="center" gap={1}>
//                           <Box sx={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
//                           <Typography sx={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600 }}>{label}</Typography>
//                         </MDBox>
//                         <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 700 }}>{val ?? 0}</Typography>
//                       </MDBox>
//                     ))}
//                   </MDBox>
//                 </Card>
//               </Grid>
//             </Grid>

//             {/* ── Recent Orders Table ── */}
//             <Card sx={{ ...sx.card }}>
//               <MDBox p={3} display="flex" justifyContent="space-between" alignItems="center" borderBottom="1px solid #f1e7dd">
//                 <div>
//                   <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: "#1d1d1d" }}>Recent Orders</Typography>
//                   <Typography sx={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#888" }}>Latest {recentOrders.length} orders from your store</Typography>
//                 </div>
//               </MDBox>
//               <TableContainer sx={{ borderRadius: "0 0 24px 24px", boxShadow: "none" }}>
//                 <Table>
//                   <TableHead className="luxury-table-head">
//                     <TableRow>
//                       {["Order ID", "Customer", "Amount", "Status"].map((h) => (
//                         <TableCell key={h}>{h}</TableCell>
//                       ))}
//                     </TableRow>
//                   </TableHead>
//                   <TableBody className="luxury-table-body">
//                     {recentOrders.length === 0 ? (
//                       <TableRow>
//                         <TableCell colSpan={4} sx={{ textAlign: "center", py: 5, color: COLORS.textMuted }}>No orders yet.</TableCell>
//                       </TableRow>
//                     ) : recentOrders.map((order) => (
//                       <TableRow key={order._id}>
//                         <TableCell sx={{ fontSize: "12px !important", color: "#888 !important" }}>#{order._id?.slice(-8)}</TableCell>
//                         <TableCell sx={{ fontWeight: "600 !important" }}>{order.userId?.name || order.customerName || "—"}</TableCell>
//                         <TableCell sx={{ fontFamily: "'Cormorant Garamond',serif !important", fontSize: "18px !important", fontWeight: "700 !important", color: `${COLORS.crimson} !important` }}>
//                           ₹{order.totalAmount?.toLocaleString()}
//                         </TableCell>
//                         <TableCell>
//                           <span className={`status-chip ${statusColorMap[order.orderStatus] || "status-pending"}`}>
//                             {order.orderStatus}
//                           </span>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </TableContainer>
//             </Card>
//           </>
//         )}
//       </MDBox>
//     </DashboardLayout>
//   );
// }


/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import axios from "axios";
import PropTypes from "prop-types";
 
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
 
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";
 
import MDBox from "components/MDBox";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
 
import Inventory2Icon from "@mui/icons-material/Inventory2";
import CategoryIcon from "@mui/icons-material/Category";
import BrandingWatermarkIcon from "@mui/icons-material/BrandingWatermark";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
 
import { globalStyles, COLORS, sx } from "assets/theme/luxuryTheme";
 
ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);
 
const DASHBOARD_API = "http://localhost:8000/api/dashboard/stats";
const ORDERS_API    = "http://localhost:8000/api/orders";
const USERS_API     = "http://localhost:8000/api/auth/users";
 
const statusColorMap = {
  Delivered: "status-completed",
  Shipped: "status-active",
  Pending: "status-pending",
  Cancelled: "status-cancelled",
};
 
// ── Stat Card ──
function StatCard({ title, value, icon, gradient }) {
  return (
    <Card sx={{ position: "relative", overflow: "hidden", borderRadius: "24px", background: gradient, color: "#fff", p: 3, minHeight: 148, boxShadow: "0 10px 30px rgba(0,0,0,0.10)" }}>
      <MDBox display="flex" justifyContent="space-between" alignItems="flex-start" position="relative" zIndex={2}>
        <div>
          <Typography sx={{ opacity: 0.85, fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#fff", fontFamily: "'Poppins',sans-serif" }}>
            {title}
          </Typography>
          <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 40, fontWeight: 700, color: "#fff", lineHeight: 1.1, mt: 0.5 }}>
            {value}
          </Typography>
        </div>
        <Avatar sx={{ width: 54, height: 54, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
          {icon}
        </Avatar>
      </MDBox>
      {/* Decorative circles */}
      <Box sx={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.08)", top: -35, right: -35 }} />
      <Box sx={{ position: "absolute", width: 70, height: 70, borderRadius: "50%", background: "rgba(255,255,255,0.06)", bottom: -20, right: 25 }} />
    </Card>
  );
}
 
StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.node.isRequired,
  gradient: PropTypes.string.isRequired,
};
 
export default function Dashboard() {
  const [stats, setStats]   = useState(null);
  const [orders, setOrders] = useState([]);
  const [users, setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const [sRes, oRes, uRes] = await Promise.all([
          axios.get(DASHBOARD_API),
          axios.get(ORDERS_API),
          axios.get(USERS_API),
        ]);
        setStats(sRes.data);
        setOrders(oRes.data.orders || []);
        setUsers(uRes.data.users || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);
 
  // ── Charts ──
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      { label: "Products", data: [4, 8, 5, 10, 7, stats?.totalProducts || 0], borderColor: COLORS.crimson, backgroundColor: "rgba(139,30,63,0.10)", tension: 0.4, fill: true },
      { label: "Orders",   data: [1, 4, 6, 8, 10, stats?.totalOrders || 0],   borderColor: COLORS.gold,   backgroundColor: "rgba(212,175,55,0.10)",  tension: 0.4 },
    ],
  };
 
  const donutData = {
    labels: ["Products", "Brands", "Categories"],
    datasets: [{ data: [stats?.totalProducts || 0, stats?.totalBrands || 0, stats?.totalCategories || 0], backgroundColor: [COLORS.crimson, COLORS.gold, "#2563EB"], borderWidth: 0 }],
  };
 
  const recentOrders = orders.slice(0, 8);
 
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <style>{globalStyles}</style>
 
      <MDBox py={3} px={{ xs: 1, sm: 2, md: 3 }}>
 
        {/* ── Hero Welcome Card ── */}
        <Card sx={{ borderRadius: "28px", p: 4, mb: 4, background: "linear-gradient(135deg,#8b1e3f,#c43d67)", color: "#fff", boxShadow: "0 12px 30px rgba(0,0,0,0.14)" }}>
          <Grid container alignItems="center" spacing={2}>
            <Grid item xs={12} md={8}>
              <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 44, fontWeight: 700, color: "#fff" }}>
                Welcome Back, Admin 👋
              </Typography>
              <Typography sx={{ fontFamily: "'Poppins',sans-serif", color: "rgba(255,255,255,0.8)", fontSize: 14, mt: 1 }}>
                Monitor your luxury saree store — orders, users, products and analytics in one place.
              </Typography>
              <Stack direction="row" spacing={5} mt={3}>
                {[["totalProducts", "Products"], ["totalOrders", "Orders"]].map(([key, label]) => (
                  <Box key={key}>
                    <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 38, fontWeight: 700, color: "#fff" }}>
                      {stats?.[key] ?? 0}
                    </Typography>
                    <Typography sx={{ fontFamily: "'Poppins',sans-serif", color: "rgba(255,255,255,0.75)", fontSize: 13 }}>
                      {label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={4} textAlign="center">
              <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="admin" style={{ width: 130, opacity: 0.9 }} />
            </Grid>
          </Grid>
        </Card>
 
        {/* ── Loading ── */}
        {loading ? (
          <MDBox display="flex" flexDirection="column" alignItems="center" py={10} gap={2}>
            <CircularProgress sx={{ color: COLORS.crimson }} />
            <span style={{ fontFamily: "'Poppins',sans-serif", color: "#666", fontWeight: 500 }}>Loading dashboard…</span>
          </MDBox>
        ) : (
          <>
            {/* ── Stat Cards ── */}
            <Grid container spacing={3} mb={4}>
              {[
                { title: "Revenue",    value: `₹${stats?.revenue || 0}`,       icon: <CurrencyRupeeIcon />,      gradient: "linear-gradient(135deg,#8b1e3f,#c43d67)" },
                { title: "Products",   value: stats?.totalProducts || 0,        icon: <Inventory2Icon />,         gradient: "linear-gradient(135deg,#111827,#374151)" },
                { title: "Brands",     value: stats?.totalBrands || 0,          icon: <BrandingWatermarkIcon />,  gradient: "linear-gradient(135deg,#d4af37,#f4d03f)" },
                { title: "Categories", value: stats?.totalCategories || 0,      icon: <CategoryIcon />,           gradient: "linear-gradient(135deg,#2563EB,#60A5FA)" },
                { title: "Orders",     value: stats?.totalOrders || 0,          icon: <ShoppingBagIcon />,        gradient: "linear-gradient(135deg,#0f766e,#14b8a6)" },
                { title: "Users",      value: users.length,                     icon: <PeopleAltIcon />,          gradient: "linear-gradient(135deg,#4c1d95,#7c3aed)" },
              ].map((s) => (
                <Grid item xs={12} sm={6} md={4} lg={2} key={s.title}>
                  <StatCard {...s} />
                </Grid>
              ))}
            </Grid>
 
            {/* ── Charts ── */}
            <Grid container spacing={3} mb={4}>
              <Grid item xs={12} md={8}>
                <Card sx={{ p: 3, borderRadius: "24px", height: "100%", border: "1px solid #f1e7dd", boxShadow: "0 6px 20px rgba(0,0,0,0.04)" }}>
                  <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <div>
                      <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: "#1d1d1d" }}>Sales Analytics</Typography>
                      <Typography sx={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#888" }}>Monthly products & order trends</Typography>
                    </div>
                    <Chip label="Live" sx={{ background: COLORS.gold, color: "#111", fontWeight: 700, borderRadius: "8px", fontFamily: "'Poppins',sans-serif" }} />
                  </MDBox>
                  <Line data={lineData} />
                </Card>
              </Grid>
 
              <Grid item xs={12} md={4}>
                <Card sx={{ p: 3, borderRadius: "24px", height: "100%", border: "1px solid #f1e7dd", boxShadow: "0 6px 20px rgba(0,0,0,0.04)" }}>
                  <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: "#1d1d1d", mb: 3 }}>Store Overview</Typography>
                  <Box sx={{ maxWidth: 220, mx: "auto" }}>
                    <Doughnut data={donutData} />
                  </Box>
                  <MDBox mt={3} display="flex" flexDirection="column" gap={1.5}>
                    {[["Products", COLORS.crimson, stats?.totalProducts], ["Brands", COLORS.gold, stats?.totalBrands], ["Categories", "#2563EB", stats?.totalCategories]].map(([label, color, val]) => (
                      <MDBox key={label} display="flex" justifyContent="space-between" alignItems="center">
                        <MDBox display="flex" alignItems="center" gap={1}>
                          <Box sx={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
                          <Typography sx={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600 }}>{label}</Typography>
                        </MDBox>
                        <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 700 }}>{val ?? 0}</Typography>
                      </MDBox>
                    ))}
                  </MDBox>
                </Card>
              </Grid>
            </Grid>
 
            {/* ── Recent Orders Table ── */}
            <Card sx={{ ...sx.card }}>
              <MDBox p={3} display="flex" justifyContent="space-between" alignItems="center" borderBottom="1px solid #f1e7dd">
                <div>
                  <Typography sx={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: "#1d1d1d" }}>Recent Orders</Typography>
                  <Typography sx={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#888" }}>Latest {recentOrders.length} orders from your store</Typography>
                </div>
              </MDBox>
              <TableContainer sx={{ borderRadius: "0 0 24px 24px", boxShadow: "none" }}>
                <Table>
                  <TableHead className="luxury-table-head">
                    <TableRow>
                      {["Order ID", "Customer", "Amount", "Status"].map((h) => (
                        <TableCell key={h}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody className="luxury-table-body">
                    {recentOrders.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} sx={{ textAlign: "center", py: 5, color: COLORS.textMuted }}>No orders yet.</TableCell>
                      </TableRow>
                    ) : recentOrders.map((order) => (
                      <TableRow key={order._id}>
                        <TableCell sx={{ fontSize: "12px !important", color: "#888 !important" }}>#{order._id?.slice(-8)}</TableCell>
                        {/* ✅ FIXED: was order.userId?.name — backend uses order.user */}
                        <TableCell sx={{ fontWeight: "600 !important" }}>{order.user?.name || "—"}</TableCell>
                        {/* ✅ FIXED: was order.totalAmount — backend uses order.totalPrice */}
                        <TableCell sx={{ fontFamily: "'Cormorant Garamond',serif !important", fontSize: "18px !important", fontWeight: "700 !important", color: `${COLORS.crimson} !important` }}>
                          ₹{order.totalPrice?.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <span className={`status-chip ${statusColorMap[order.orderStatus] || "status-pending"}`}>
                            {order.orderStatus}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </>
        )}
      </MDBox>
    </DashboardLayout>
  );
}