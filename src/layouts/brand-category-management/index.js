/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import axios from "axios";
import { getImageUrl } from "utils/imageUrl";

import {
  Grid,
  Card,
  Button,
  TextField,
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DiamondIcon from "@mui/icons-material/Diamond";
import CloseIcon from "@mui/icons-material/Close";
import CategoryIcon from "@mui/icons-material/Category";

import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import MDBox from "components/MDBox";

import { globalStyles, COLORS, sx } from "assets/theme/luxuryTheme";

const API_BRANDS = "http://localhost:8000/api/brands";
const API_CATEGORIES = "http://localhost:8000/api/categories";

// ── Reusable card for brand/category items ──
function ItemCard({ item, type, onEdit, onDelete }) {
  return (
    <Card sx={{ ...sx.card, p: 2.5, display: "flex", alignItems: "center", gap: 2 }}>
      {item.image && (
        <img
          src={getImageUrl(item.image)}
          alt={item.name}
          style={{ width: 56, height: 56, borderRadius: 12, objectFit: "cover", flexShrink: 0 }}
          onError={(e) => { e.target.style.display = "none"; }}
        />
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 700, color: "#1d1d1d", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {item.name}
        </div>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: COLORS.textGold, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
          {type}
        </div>
      </div>
      <MDBox display="flex" gap={1} flexShrink={0}>
        <button className="lux-action-btn lux-btn-edit" onClick={() => onEdit(item)}>
          <EditIcon fontSize="small" />
        </button>
        <button className="lux-action-btn lux-btn-delete" onClick={() => onDelete(item._id)}>
          <DeleteIcon fontSize="small" />
        </button>
      </MDBox>
    </Card>
  );
}

// ── Add-item row ──
function AddRow({ label, value, onChange, onAdd }) {
  return (
    <MDBox display="flex" gap={2} alignItems="center" mb={3}>
      <TextField
        fullWidth
        label={`New ${label} name`}
        value={value}
        onChange={onChange}
        className="luxury-filter-input"
        onKeyDown={(e) => e.key === "Enter" && onAdd()}
      />
      <Button
        startIcon={<AddIcon />}
        onClick={onAdd}
        sx={{ ...sx.primaryBtn, px: 4, flexShrink: 0 }}
      >
        Add
      </Button>
    </MDBox>
  );
}

export default function BrandCategoryManagement() {
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newBrand, setNewBrand] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [editItem, setEditItem] = useState(null);   // { _id, name, type }
  const [editName, setEditName] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null); // { id, type }

  // ── Fetch ──
  const loadData = async () => {
    try {
      const [bRes, cRes] = await Promise.all([axios.get(API_BRANDS), axios.get(API_CATEGORIES)]);
      setBrands(Array.isArray(bRes.data) ? bRes.data : bRes.data.brands || []);
      setCategories(Array.isArray(cRes.data) ? cRes.data : cRes.data.categories || []);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { loadData(); }, []);

  // ── Add ──
  const addItem = async (type) => {
    const name = type === "brand" ? newBrand : newCategory;
    if (!name.trim()) return;
    const api = type === "brand" ? API_BRANDS : API_CATEGORIES;
    try {
      const formData = new FormData();
      formData.append("name", name);
      const res = await axios.post(api, formData, { headers: { "Content-Type": "multipart/form-data" } });
      if (type === "brand") { setBrands((p) => [...p, res.data]); setNewBrand(""); }
      else { setCategories((p) => [...p, res.data]); setNewCategory(""); }
    } catch (err) { console.error(err); }
  };

  // ── Delete ──
  const handleDelete = async () => {
    if (!deleteTarget) return;
    const api = deleteTarget.type === "brand" ? API_BRANDS : API_CATEGORIES;
    try {
      await axios.delete(`${api}/${deleteTarget.id}`);
      if (deleteTarget.type === "brand") setBrands((p) => p.filter((b) => b._id !== deleteTarget.id));
      else setCategories((p) => p.filter((c) => c._id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) { console.error(err); }
  };

  // ── Edit ──
  const openEdit = (item, type) => { setEditItem({ ...item, type }); setEditName(item.name); };

  const handleUpdate = async () => {
    const api = editItem.type === "brand" ? API_BRANDS : API_CATEGORIES;
    try {
      const res = await axios.put(`${api}/${editItem._id}`, { name: editName });
      if (editItem.type === "brand") setBrands((p) => p.map((b) => b._id === editItem._id ? res.data : b));
      else setCategories((p) => p.map((c) => c._id === editItem._id ? res.data : c));
      setEditItem(null);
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
              CATALOGUE SETTINGS
            </span>
          </MDBox>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 700, color: "#fff", margin: 0 }} className="luxury-hero-title">
            Brand & Category
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'Poppins',sans-serif", marginTop: 10, fontSize: 14 }}>
            Organise your saree catalogue with brands and categories.
          </p>
        </div>

        <Grid container spacing={4}>

          {/* ── Brands ── */}
          <Grid item xs={12} md={6}>
            <Card sx={{ ...sx.card, p: 3 }}>
              <MDBox display="flex" alignItems="center" gap={1.5} mb={3}>
                <CategoryIcon sx={{ color: COLORS.crimson }} />
                <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: "#1d1d1d" }}>
                  Brands
                  <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: COLORS.textMuted, fontWeight: 400, marginLeft: 10 }}>
                    ({brands.length})
                  </span>
                </h2>
              </MDBox>

              <AddRow
                label="Brand"
                value={newBrand}
                onChange={(e) => setNewBrand(e.target.value)}
                onAdd={() => addItem("brand")}
              />

              <MDBox display="flex" flexDirection="column" gap={2}>
                {brands.length === 0 ? (
                  <p style={{ textAlign: "center", color: COLORS.textMuted, fontFamily: "'Poppins',sans-serif" }}>No brands yet.</p>
                ) : brands.map((b) => (
                  <ItemCard
                    key={b._id} item={b} type="Brand"
                    onEdit={(item) => openEdit(item, "brand")}
                    onDelete={(id) => setDeleteTarget({ id, type: "brand" })}
                  />
                ))}
              </MDBox>
            </Card>
          </Grid>

          {/* ── Categories ── */}
          <Grid item xs={12} md={6}>
            <Card sx={{ ...sx.card, p: 3 }}>
              <MDBox display="flex" alignItems="center" gap={1.5} mb={3}>
                <CategoryIcon sx={{ color: COLORS.crimson }} />
                <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: "#1d1d1d" }}>
                  Categories
                  <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: COLORS.textMuted, fontWeight: 400, marginLeft: 10 }}>
                    ({categories.length})
                  </span>
                </h2>
              </MDBox>

              <AddRow
                label="Category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                onAdd={() => addItem("category")}
              />

              <MDBox display="flex" flexDirection="column" gap={2}>
                {categories.length === 0 ? (
                  <p style={{ textAlign: "center", color: COLORS.textMuted, fontFamily: "'Poppins',sans-serif" }}>No categories yet.</p>
                ) : categories.map((c) => (
                  <ItemCard
                    key={c._id} item={c} type="Category"
                    onEdit={(item) => openEdit(item, "category")}
                    onDelete={(id) => setDeleteTarget({ id, type: "category" })}
                  />
                ))}
              </MDBox>
            </Card>
          </Grid>
        </Grid>

        {/* ── Edit Modal ── */}
        <Dialog open={!!editItem} onClose={() => setEditItem(null)} maxWidth="sm" fullWidth>
          <DialogContent sx={{ p: 4 }}>
            <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond',serif", fontSize: 36, color: COLORS.crimson }}>
                Edit {editItem?.type === "brand" ? "Brand" : "Category"}
              </h2>
              <IconButton onClick={() => setEditItem(null)} sx={{ background: "#f7f2ef" }}>
                <CloseIcon />
              </IconButton>
            </MDBox>
            <TextField fullWidth label="Name" value={editName} onChange={(e) => setEditName(e.target.value)} sx={{ mb: 3 }} />
            <Button fullWidth sx={sx.dialogSubmitBtn} onClick={handleUpdate}>
              Save Changes
            </Button>
          </DialogContent>
        </Dialog>

        {/* ── Delete Confirm ── */}
        <Dialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} maxWidth="xs" fullWidth>
          <DialogContent sx={{ p: 4, textAlign: "center" }}>
            <CategoryIcon sx={{ fontSize: 56, color: COLORS.crimson, mb: 2 }} />
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: "#222", margin: 0 }}>
              Delete {deleteTarget?.type === "brand" ? "Brand" : "Category"}?
            </h2>
            <p style={{ color: COLORS.textMuted, fontFamily: "'Poppins',sans-serif", marginTop: 8 }}>
              This action cannot be undone.
            </p>
          </DialogContent>
          <DialogActions sx={{ px: 4, pb: 3, gap: 1 }}>
            <Button fullWidth variant="outlined" onClick={() => setDeleteTarget(null)}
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
