// /* eslint-disable react/prop-types */
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// import {
//   Card,
//   Grid,
//   TextField,
//   Button,
//   Dialog,
//   DialogContent,
//   DialogActions,
//   IconButton,
//   MenuItem,
//   Chip,
//   InputAdornment,
//   CircularProgress,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
// } from "@mui/material";

// import SearchIcon from "@mui/icons-material/Search";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import CloseIcon from "@mui/icons-material/Close";
// import DiamondIcon from "@mui/icons-material/Diamond";
// import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import DashboardNavbar from "examples/Navbars/DashboardNavbar";
// import MDBox from "components/MDBox";
// import OrderDetailsModal from "components/OrderDetailsModal";

// import { globalStyles, COLORS, sx } from "assets/theme/luxuryTheme";

// const API = "http://localhost:8000/api/orders";

// const ORDER_STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
// const PAYMENT_STATUSES = ["Pending", "Paid", "Failed", "Refunded"];

// const statusColorMap = {
//   Pending: "status-pending",
//   Processing: "status-pending",
//   Shipped: "status-active",
//   Delivered: "status-completed",
//   Cancelled: "status-cancelled",
//   Paid: "status-completed",
//   Failed: "status-cancelled",
//   Refunded: "status-inactive",
// };

// export default function OrderManagement() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [viewOrder, setViewOrder] = useState(null);
//   const [editOrder, setEditOrder] = useState(null);
//   const [deleteId, setDeleteId] = useState(null);
//   const [editForm, setEditForm] = useState({ orderStatus: "", paymentStatus: "" });

//   // ── Fetch ──
//   const fetchOrders = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get(API);
//       setOrders(data.orders || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { fetchOrders(); }, []);

//   // ── Filter ──
//   const filtered = orders.filter((o) =>
//     (o?._id || "").toLowerCase().includes(search.toLowerCase())
//   );

//   // ── Delete ──
//   const handleDelete = async () => {
//     try {
//       await axios.delete(`${API}/${deleteId}`);
//       setDeleteId(null);
//       fetchOrders();
//     } catch (err) { console.error(err); }
//   };

//   // ── Edit ──
//   const openEdit = (order) => {
//     setEditOrder(order);
//     setEditForm({ orderStatus: order.orderStatus, paymentStatus: order.paymentStatus });
//   };

//   const handleUpdate = async () => {
//     try {
//       await axios.put(`${API}/${editOrder._id}/status`, editForm);
//       setEditOrder(null);
//       fetchOrders();
//     } catch (err) { console.error(err); }
//   };

//   return (
//     <DashboardLayout>
//       <DashboardNavbar />
//       <style>{globalStyles}</style>

//       <MDBox py={3} px={{ xs: 1, sm: 2, md: 3 }}>

//         {/* ── Hero ── */}
//         <div className="luxury-hero">
//           <MDBox display="flex" alignItems="center" gap={1} mb={1}>
//             <DiamondIcon sx={{ color: COLORS.gold }} />
//             <span style={{ color: COLORS.gold, fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 1 }}>
//               ORDER FULFILMENT
//             </span>
//           </MDBox>
//           <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 700, color: "#fff", margin: 0 }} className="luxury-hero-title">
//             Order Management
//           </h1>
//           <p style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'Poppins',sans-serif", marginTop: 10, fontSize: 14 }}>
//             Track, update and manage all customer orders seamlessly.
//           </p>
//         </div>

//         {/* ── Filter ── */}
//         <div className="luxury-filter-box" style={{ marginBottom: 28 }}>
//           <Grid container spacing={2} alignItems="center">
//             <Grid item xs={12} md={9}>
//               <TextField
//                 className="luxury-filter-input"
//                 fullWidth
//                 label="Search by Order ID"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 InputProps={{
//                   startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12} md={3} display="flex">
//               <Button fullWidth sx={sx.resetBtn} onClick={() => setSearch("")}>Clear</Button>
//             </Grid>
//           </Grid>
//         </div>

//         {/* ── Table ── */}
//         <Card sx={sx.card}>
//           {loading ? (
//             <MDBox display="flex" flexDirection="column" alignItems="center" py={10} gap={2}>
//               <CircularProgress sx={{ color: COLORS.crimson }} />
//               <span style={{ fontFamily: "'Poppins',sans-serif", color: "#666", fontWeight: 500 }}>
//                 Loading orders…
//               </span>
//             </MDBox>
//           ) : (
//             <TableContainer sx={{ borderRadius: "24px", boxShadow: "none" }}>
//               <Table sx={{ minWidth: 900, tableLayout: "auto" }}>
//                 <TableHead className="luxury-table-head">
//                   <TableRow>
//                     {["Order ID", "Customer", "Items", "Total", "Order Status", "Payment", "Actions"].map((h) => (
//                       <TableCell key={h}>{h}</TableCell>
//                     ))}
//                   </TableRow>
//                 </TableHead>
//                 <TableBody className="luxury-table-body">
//                   {filtered.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={7} sx={{ textAlign: "center", py: 5, color: COLORS.textMuted }}>
//                         No orders found.
//                       </TableCell>
//                     </TableRow>
//                   ) : filtered.map((order) => (
//                     <TableRow key={order._id}>
//                       <TableCell sx={{ fontFamily: "'Poppins',sans-serif", fontSize: "12px !important", color: "#888 !important" }}>
//                         #{order._id?.slice(-8)}
//                       </TableCell>
//                       <TableCell sx={{ fontWeight: "600 !important" }}>
//                         {order.userId?.name || order.customerName || "—"}
//                       </TableCell>
//                       <TableCell>{order.items?.length || 0}</TableCell>
//                       <TableCell sx={{ fontFamily: "'Cormorant Garamond',serif !important", fontSize: "18px !important", fontWeight: "700 !important", color: `${COLORS.crimson} !important` }}>
//                         ₹{order.totalAmount?.toLocaleString()}
//                       </TableCell>
//                       <TableCell>
//                         <span className={`status-chip ${statusColorMap[order.orderStatus] || ""}`}>
//                           {order.orderStatus}
//                         </span>
//                       </TableCell>
//                       <TableCell>
//                         <span className={`status-chip ${statusColorMap[order.paymentStatus] || ""}`}>
//                           {order.paymentStatus}
//                         </span>
//                       </TableCell>
//                       <TableCell>
//                         <MDBox display="flex" gap={1}>
//                           <button className="lux-action-btn lux-btn-view" onClick={() => setViewOrder(order)}>
//                             <VisibilityIcon fontSize="small" />
//                           </button>
//                           <button className="lux-action-btn lux-btn-edit" onClick={() => openEdit(order)}>
//                             <EditIcon fontSize="small" />
//                           </button>
//                           <button className="lux-action-btn lux-btn-delete" onClick={() => setDeleteId(order._id)}>
//                             <DeleteIcon fontSize="small" />
//                           </button>
//                         </MDBox>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           )}
//         </Card>

//         {/* ── View Modal ── */}
//         {viewOrder && (
//           <OrderDetailsModal
//             order={viewOrder}
//             open={!!viewOrder}
//             onClose={() => setViewOrder(null)}
//           />
//         )}

//         {/* ── Edit Modal ── */}
//         <Dialog open={!!editOrder} onClose={() => setEditOrder(null)} maxWidth="sm" fullWidth>
//           <DialogContent sx={{ p: 4 }}>
//             <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//               <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond',serif", fontSize: 36, color: COLORS.crimson }}>
//                 Update Order
//               </h2>
//               <IconButton onClick={() => setEditOrder(null)} sx={{ background: "#f7f2ef" }}>
//                 <CloseIcon />
//               </IconButton>
//             </MDBox>
//             <Grid container spacing={2.5}>
//               <Grid item xs={12}>
//                 <TextField
//                   select fullWidth label="Order Status"
//                   value={editForm.orderStatus}
//                   onChange={(e) => setEditForm({ ...editForm, orderStatus: e.target.value })}
//                 >
//                   {ORDER_STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
//                 </TextField>
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   select fullWidth label="Payment Status"
//                   value={editForm.paymentStatus}
//                   onChange={(e) => setEditForm({ ...editForm, paymentStatus: e.target.value })}
//                 >
//                   {PAYMENT_STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
//                 </TextField>
//               </Grid>
//               <Grid item xs={12}>
//                 <Button fullWidth sx={sx.dialogSubmitBtn} onClick={handleUpdate}>
//                   Update Order
//                 </Button>
//               </Grid>
//             </Grid>
//           </DialogContent>
//         </Dialog>

//         {/* ── Delete Confirm ── */}
//         <Dialog open={!!deleteId} onClose={() => setDeleteId(null)} maxWidth="xs" fullWidth>
//           <DialogContent sx={{ p: 4, textAlign: "center" }}>
//             <ShoppingBagIcon sx={{ fontSize: 56, color: COLORS.crimson, mb: 2 }} />
//             <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: "#222", margin: 0 }}>
//               Delete Order?
//             </h2>
//             <p style={{ color: COLORS.textMuted, fontFamily: "'Poppins',sans-serif", marginTop: 8 }}>
//               This action cannot be undone.
//             </p>
//           </DialogContent>
//           <DialogActions sx={{ px: 4, pb: 3, gap: 1 }}>
//             <Button fullWidth variant="outlined" onClick={() => setDeleteId(null)}
//               sx={{ borderRadius: "12px", textTransform: "none", borderColor: "#ddd", color: "#555" }}>
//               Cancel
//             </Button>
//             <Button fullWidth onClick={handleDelete}
//               sx={{ background: COLORS.crimson, color: "#fff", borderRadius: "12px", textTransform: "none", "&:hover": { background: COLORS.crimsonDark } }}>
//               Delete
//             </Button>
//           </DialogActions>
//         </Dialog>

//       </MDBox>
//     </DashboardLayout>
//   );
// }

/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import axios from "axios";
 
import {
  Card,
  Grid,
  TextField,
  Button,
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  MenuItem,
  Chip,
  InputAdornment,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
 
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CloseIcon from "@mui/icons-material/Close";
import DiamondIcon from "@mui/icons-material/Diamond";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
 
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import MDBox from "components/MDBox";
import OrderDetailsModal from "components/OrderDetailsModal";
 
import { globalStyles, COLORS, sx } from "assets/theme/luxuryTheme";
 
const API = "http://localhost:8000/api/orders";
 
const ORDER_STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
const PAYMENT_STATUSES = ["Pending", "Paid", "Failed", "Refunded"];
 
const statusColorMap = {
  Pending: "status-pending",
  Processing: "status-pending",
  Shipped: "status-active",
  Delivered: "status-completed",
  Cancelled: "status-cancelled",
  Paid: "status-completed",
  Failed: "status-cancelled",
  Refunded: "status-inactive",
};
 
export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [viewOrder, setViewOrder] = useState(null);
  const [editOrder, setEditOrder] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [editForm, setEditForm] = useState({ orderStatus: "", paymentStatus: "" });
 
  // ── Fetch ──
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(API);
      setOrders(data.orders || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => { fetchOrders(); }, []);
 
  // ── Filter ──
  const filtered = orders.filter((o) =>
    (o?._id || "").toLowerCase().includes(search.toLowerCase())
  );
 
  // ── Delete ──
  const handleDelete = async () => {
    try {
      await axios.delete(`${API}/${deleteId}`);
      setDeleteId(null);
      fetchOrders();
    } catch (err) { console.error(err); }
  };
 
  // ── Edit ──
  const openEdit = (order) => {
    setEditOrder(order);
    setEditForm({ orderStatus: order.orderStatus, paymentStatus: order.paymentStatus });
  };
 
  const handleUpdate = async () => {
    try {
      await axios.put(`${API}/${editOrder._id}/status`, editForm);
      setEditOrder(null);
      fetchOrders();
    } catch (err) { console.error(err); }
  };
 
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <style>{globalStyles}</style>
 
      <MDBox py={3} px={{ xs: 1, sm: 2, md: 3 }}>
 
        {/* ── Hero ── */}
        <div className="luxury-hero">
          <MDBox display="flex" alignItems="center" gap={1} mb={1}>
            <DiamondIcon sx={{ color: COLORS.gold }} />
            <span style={{ color: COLORS.gold, fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 1 }}>
              ORDER FULFILMENT
            </span>
          </MDBox>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 700, color: "#fff", margin: 0 }} className="luxury-hero-title">
            Order Management
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'Poppins',sans-serif", marginTop: 10, fontSize: 14 }}>
            Track, update and manage all customer orders seamlessly.
          </p>
        </div>
 
        {/* ── Filter ── */}
        <div className="luxury-filter-box" style={{ marginBottom: 28 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={9}>
              <TextField
                className="luxury-filter-input"
                fullWidth
                label="Search by Order ID"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3} display="flex">
              <Button fullWidth sx={sx.resetBtn} onClick={() => setSearch("")}>Clear</Button>
            </Grid>
          </Grid>
        </div>
 
        {/* ── Table ── */}
        <Card sx={sx.card}>
          {loading ? (
            <MDBox display="flex" flexDirection="column" alignItems="center" py={10} gap={2}>
              <CircularProgress sx={{ color: COLORS.crimson }} />
              <span style={{ fontFamily: "'Poppins',sans-serif", color: "#666", fontWeight: 500 }}>
                Loading orders…
              </span>
            </MDBox>
          ) : (
            <TableContainer sx={{ borderRadius: "24px", boxShadow: "none" }}>
              <Table sx={{ minWidth: 900, tableLayout: "auto" }}>
                <TableHead className="luxury-table-head">
                  <TableRow>
                    {["Order ID", "Customer", "Items", "Total", "Order Status", "Payment", "Actions"].map((h) => (
                      <TableCell key={h}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody className="luxury-table-body">
                  {filtered.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} sx={{ textAlign: "center", py: 5, color: COLORS.textMuted }}>
                        No orders found.
                      </TableCell>
                    </TableRow>
                  ) : filtered.map((order) => (
                    <TableRow key={order._id}>
                      <TableCell sx={{ fontFamily: "'Poppins',sans-serif", fontSize: "12px !important", color: "#888 !important" }}>
                        #{order._id?.slice(-8)}
                      </TableCell>
                      {/* ✅ FIXED: was order.userId?.name — backend uses order.user */}
                      <TableCell sx={{ fontWeight: "600 !important" }}>
                        {order.user?.name || "—"}
                      </TableCell>
                      {/* ✅ FIXED: was order.items?.length — backend uses order.products */}
                      <TableCell>{order.products?.length || 0}</TableCell>
                      {/* ✅ FIXED: was order.totalAmount — backend uses order.totalPrice */}
                      <TableCell sx={{ fontFamily: "'Cormorant Garamond',serif !important", fontSize: "18px !important", fontWeight: "700 !important", color: `${COLORS.crimson} !important` }}>
                        ₹{order.totalPrice?.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <span className={`status-chip ${statusColorMap[order.orderStatus] || ""}`}>
                          {order.orderStatus}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`status-chip ${statusColorMap[order.paymentStatus] || ""}`}>
                          {order.paymentStatus}
                        </span>
                      </TableCell>
                      <TableCell>
                        <MDBox display="flex" gap={1}>
                          <button className="lux-action-btn lux-btn-view" onClick={() => setViewOrder(order)}>
                            <VisibilityIcon fontSize="small" />
                          </button>
                          <button className="lux-action-btn lux-btn-edit" onClick={() => openEdit(order)}>
                            <EditIcon fontSize="small" />
                          </button>
                          <button className="lux-action-btn lux-btn-delete" onClick={() => setDeleteId(order._id)}>
                            <DeleteIcon fontSize="small" />
                          </button>
                        </MDBox>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Card>
 
        {/* ── View Modal ── */}
        {viewOrder && (
          <OrderDetailsModal
            order={viewOrder}
            open={!!viewOrder}
            onClose={() => setViewOrder(null)}
          />
        )}
 
        {/* ── Edit Modal ── */}
        <Dialog open={!!editOrder} onClose={() => setEditOrder(null)} maxWidth="sm" fullWidth>
          <DialogContent sx={{ p: 4 }}>
            <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond',serif", fontSize: 36, color: COLORS.crimson }}>
                Update Order
              </h2>
              <IconButton onClick={() => setEditOrder(null)} sx={{ background: "#f7f2ef" }}>
                <CloseIcon />
              </IconButton>
            </MDBox>
            <Grid container spacing={2.5}>
              <Grid item xs={12}>
                <TextField
                  select fullWidth label="Order Status"
                  value={editForm.orderStatus}
                  onChange={(e) => setEditForm({ ...editForm, orderStatus: e.target.value })}
                >
                  {ORDER_STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  select fullWidth label="Payment Status"
                  value={editForm.paymentStatus}
                  onChange={(e) => setEditForm({ ...editForm, paymentStatus: e.target.value })}
                >
                  {PAYMENT_STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <Button fullWidth sx={sx.dialogSubmitBtn} onClick={handleUpdate}>
                  Update Order
                </Button>
              </Grid>
            </Grid>
          </DialogContent>
        </Dialog>
 
        {/* ── Delete Confirm ── */}
        <Dialog open={!!deleteId} onClose={() => setDeleteId(null)} maxWidth="xs" fullWidth>
          <DialogContent sx={{ p: 4, textAlign: "center" }}>
            <ShoppingBagIcon sx={{ fontSize: 56, color: COLORS.crimson, mb: 2 }} />
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: "#222", margin: 0 }}>
              Delete Order?
            </h2>
            <p style={{ color: COLORS.textMuted, fontFamily: "'Poppins',sans-serif", marginTop: 8 }}>
              This action cannot be undone.
            </p>
          </DialogContent>
          <DialogActions sx={{ px: 4, pb: 3, gap: 1 }}>
            <Button fullWidth variant="outlined" onClick={() => setDeleteId(null)}
              sx={{ borderRadius: "12px", textTransform: "none", borderColor: "#ddd", color: "#555" }}>
              Cancel
            </Button>
            <Button fullWidth onClick={handleDelete}
              sx={{ background: COLORS.crimson, color: "#fff", borderRadius: "12px", textTransform: "none", "&:hover": { background: COLORS.crimsonDark } }}>
              Delete
            </Button>
          </DialogActions>
        </Dialog>
 
      </MDBox>
    </DashboardLayout>
  );
}