/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Card,
  Grid,
  Button,
  TextField,
  MenuItem,
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import DiamondIcon from "@mui/icons-material/Diamond";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import CloseIcon from "@mui/icons-material/Close";

import MDBox from "components/MDBox";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

import { getCoupons, createCoupon, updateCoupon, deleteCoupon } from "services/couponService";
import { globalStyles, COLORS, sx } from "assets/theme/luxuryTheme";

const EMPTY_FORM = {
  code: "",
  value: "",
  usageLimit: "",
  type: "percentage",
  applicableTLD: "All Products",
  status: "active",
};

export default function CouponManagement() {
  const [coupons, setCoupons] = useState([]);
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  // ── Fetch ──
  const loadCoupons = async () => {
    try {
      const res = await getCoupons();
      setCoupons(Array.isArray(res.data) ? res.data : []);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { loadCoupons(); }, []);

  // ── Filter ──
  const filtered = coupons.filter((c) =>
    (c.code || "").toLowerCase().includes(search.toLowerCase())
  );

  // ── Open form ──
  const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setFormOpen(true); };
  const openEdit = (coupon) => {
    setForm({ code: coupon.code, value: coupon.value, usageLimit: coupon.usageLimit, type: coupon.type, applicableTLD: coupon.applicableTLD, status: coupon.status });
    setEditId(coupon._id);
    setFormOpen(true);
  };

  // ── Save ──
  const handleSave = async () => {
    try {
      if (editId) {
        await updateCoupon(editId, form);
        toast.success("Coupon updated!");
      } else {
        await createCoupon(form);
        toast.success("Coupon created!");
      }
      setFormOpen(false);
      loadCoupons();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    }
  };

  // ── Delete ──
  const handleDelete = async () => {
    try {
      await deleteCoupon(deleteId);
      setDeleteId(null);
      loadCoupons();
      toast.success("Coupon deleted.");
    } catch (err) { console.error(err); }
  };

  const field = (key) => ({
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
  });

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <style>{globalStyles}</style>

      <MDBox py={3} px={{ xs: 1, sm: 2, md: 3 }}>

        {/* ── Hero ── */}
        <div className="luxury-hero">
          <MDBox display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <div>
              <MDBox display="flex" alignItems="center" gap={1} mb={1}>
                <DiamondIcon sx={{ color: COLORS.gold }} />
                <span style={{ color: COLORS.gold, fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 1 }}>
                  PROMOTIONS
                </span>
              </MDBox>
              <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 700, color: "#fff", margin: 0 }} className="luxury-hero-title">
                Coupon Management
              </h1>
              <p style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'Poppins',sans-serif", marginTop: 10, fontSize: 14 }}>
                Create and manage discount coupons for your customers.
              </p>
            </div>
            <Button startIcon={<AddIcon />} onClick={openAdd} sx={sx.primaryBtn}>
              Add Coupon
            </Button>
          </MDBox>
        </div>

        {/* ── Filter ── */}
        <div className="luxury-filter-box" style={{ marginBottom: 28 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={9}>
              <TextField
                className="luxury-filter-input"
                fullWidth
                label="Search coupons by code"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
              />
            </Grid>
            <Grid item xs={12} md={3} display="flex">
              <Button fullWidth sx={sx.resetBtn} onClick={() => setSearch("")}>Clear</Button>
            </Grid>
          </Grid>
        </div>

        {/* ── Table ── */}
        <Card sx={sx.card}>
          <TableContainer sx={{ borderRadius: "24px", boxShadow: "none" }}>
            <Table sx={{ minWidth: 700 }}>
              <TableHead className="luxury-table-head">
                <TableRow>
                  {["Code", "Type", "Value", "Usage Limit", "Applicable To", "Status", "Actions"].map((h) => (
                    <TableCell key={h}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody className="luxury-table-body">
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} sx={{ textAlign: "center", py: 5, color: COLORS.textMuted }}>
                      No coupons found.
                    </TableCell>
                  </TableRow>
                ) : filtered.map((coupon) => (
                  <TableRow key={coupon._id}>
                    <TableCell sx={{ fontWeight: "700 !important", fontFamily: "'Cormorant Garamond',serif !important", fontSize: "18px !important" }}>
                      {coupon.code}
                    </TableCell>
                    <TableCell>
                      <span className="status-chip" style={{ background: coupon.type === "percentage" ? "#fff8e1" : "#e8f5e9", color: coupon.type === "percentage" ? "#e65100" : "#1b5e20" }}>
                        {coupon.type}
                      </span>
                    </TableCell>
                    <TableCell sx={{ fontFamily: "'Cormorant Garamond',serif !important", fontSize: "18px !important", color: `${COLORS.crimson} !important`, fontWeight: "700 !important" }}>
                      {coupon.type === "percentage" ? `${coupon.value}%` : `₹${coupon.value}`}
                    </TableCell>
                    <TableCell>{coupon.usageLimit}</TableCell>
                    <TableCell>{coupon.applicableTLD}</TableCell>
                    <TableCell>
                      <span className={`status-chip ${coupon.status === "active" ? "status-active" : "status-inactive"}`}>
                        {coupon.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <MDBox display="flex" gap={1}>
                        <button className="lux-action-btn lux-btn-edit" onClick={() => openEdit(coupon)}>
                          <EditIcon fontSize="small" />
                        </button>
                        <button className="lux-action-btn lux-btn-delete" onClick={() => setDeleteId(coupon._id)}>
                          <DeleteIcon fontSize="small" />
                        </button>
                      </MDBox>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* ── Add / Edit Modal ── */}
        <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
          <DialogContent sx={{ p: 4 }}>
            <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <div>
                <h2 style={{ margin: 0, color: COLORS.crimson, fontFamily: "'Cormorant Garamond',serif", fontSize: 38, fontWeight: 700 }}>
                  {editId ? "Edit Coupon" : "Add Coupon"}
                </h2>
                <p style={{ marginTop: 4, color: "#777", fontFamily: "'Poppins',sans-serif", fontSize: 14 }}>
                  {editId ? "Update coupon details" : "Create a new discount code"}
                </p>
              </div>
              <IconButton onClick={() => setFormOpen(false)} sx={{ background: "#f7f2ef" }}>
                <CloseIcon />
              </IconButton>
            </MDBox>

            <Grid container spacing={2.5}>
              <Grid item xs={12} md={6}>
                <TextField fullWidth label="Coupon Code" {...field("code")} />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField fullWidth select label="Type" {...field("type")}>
                  <MenuItem value="percentage">Percentage (%)</MenuItem>
                  <MenuItem value="flat">Flat (₹)</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField fullWidth type="number" label="Value" {...field("value")} />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField fullWidth type="number" label="Usage Limit" {...field("usageLimit")} />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField fullWidth label="Applicable To" {...field("applicableTLD")} />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField fullWidth select label="Status" {...field("status")}>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <Button fullWidth sx={sx.dialogSubmitBtn} onClick={handleSave}>
                  {editId ? "Update Coupon" : "Create Coupon"}
                </Button>
              </Grid>
            </Grid>
          </DialogContent>
        </Dialog>

        {/* ── Delete Confirm ── */}
        <Dialog open={!!deleteId} onClose={() => setDeleteId(null)} maxWidth="xs" fullWidth>
          <DialogContent sx={{ p: 4, textAlign: "center" }}>
            <LocalOfferIcon sx={{ fontSize: 56, color: COLORS.crimson, mb: 2 }} />
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: "#222", margin: 0 }}>
              Delete Coupon?
            </h2>
            <p style={{ color: COLORS.textMuted, fontFamily: "'Poppins',sans-serif", marginTop: 8 }}>
              This coupon will be permanently removed.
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
