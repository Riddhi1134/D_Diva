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
  InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import CloseIcon from "@mui/icons-material/Close";
import DiamondIcon from "@mui/icons-material/Diamond";
import { FaToggleOn, FaToggleOff } from "react-icons/fa";

import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import MDBox from "components/MDBox";

import { globalStyles, COLORS, sx } from "assets/theme/luxuryTheme";

const API = "http://localhost:8000/api/auth/users";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  // ── Fetch ──
  const fetchUsers = async () => {
    try {
      const res = await axios.get(API);
      setUsers(res.data.users || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  // ── Filter ──
  const filtered = users.filter((u) => {
    const s = search.toLowerCase();
    return (
      (u.name || "").toLowerCase().includes(s) ||
      (u.email || "").toLowerCase().includes(s) ||
      (u.phone || "").toLowerCase().includes(s)
    );
  });

  // ── Delete ──
  const handleDelete = async () => {
    try {
      await axios.delete(`${API}/${deleteId}`);
      setDeleteId(null);
      fetchUsers();
    } catch (err) { console.error(err); }
  };

  // ── Toggle Status ──
  const toggleStatus = async (id) => {
    try {
      await axios.patch(`${API}/${id}/status`);
      fetchUsers();
    } catch (err) { console.error(err); }
  };

  // ── Edit ──
  const openEdit = (user) => {
    setEditUser(user);
    setForm({ name: user.name || "", email: user.email || "", phone: user.phone || "" });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`${API}/${editUser._id}`, form);
      setEditUser(null);
      fetchUsers();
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
              ADMINISTRATION
            </span>
          </MDBox>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 700, color: "#fff", margin: 0 }} className="luxury-hero-title">
            User Management
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'Poppins',sans-serif", marginTop: 10, fontSize: 14 }}>
            View, edit and manage all registered customers.
          </p>
        </div>

        {/* ── Filter ── */}
        <div className="luxury-filter-box" style={{ marginBottom: 28 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={9}>
              <TextField
                className="luxury-filter-input"
                fullWidth
                label="Search users by name, email or phone"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start"><SearchIcon /></InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={3} display="flex">
              <Button fullWidth sx={sx.resetBtn} onClick={() => setSearch("")}>
                Clear
              </Button>
            </Grid>
          </Grid>
        </div>

        {/* ── Table ── */}
        <Card sx={sx.card}>
          <MDBox p={2} sx={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr className="luxury-table-head">
                  <th style={{ padding: "16px 20px", textAlign: "left" }}>#</th>
                  <th style={{ padding: "16px 20px", textAlign: "left" }}>Name</th>
                  <th style={{ padding: "16px 20px", textAlign: "left" }}>Email</th>
                  <th style={{ padding: "16px 20px", textAlign: "left" }}>Phone</th>
                  <th style={{ padding: "16px 20px", textAlign: "center" }}>Status</th>
                  <th style={{ padding: "16px 20px", textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody className="luxury-table-body">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center", padding: 40, color: COLORS.textMuted, fontFamily: "'Poppins',sans-serif" }}>
                      No users found.
                    </td>
                  </tr>
                ) : filtered.map((user, idx) => (
                  <tr key={user._id} style={{ borderBottom: "1px solid #faf0ec" }}>
                    <td>{idx + 1}</td>
                    <td style={{ fontWeight: 600 }}>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || "—"}</td>
                    <td style={{ textAlign: "center" }}>
                      <span className={`status-chip ${user.status === "Active" ? "status-active" : "status-inactive"}`}>
                        {user.status || "Active"}
                      </span>
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <MDBox display="flex" justifyContent="center" gap={1}>
                        <button className="lux-action-btn lux-btn-view" onClick={() => setSelectedUser(user)}>
                          <VisibilityIcon fontSize="small" />
                        </button>
                        <button className="lux-action-btn lux-btn-edit" onClick={() => openEdit(user)}>
                          <EditIcon fontSize="small" />
                        </button>
                        <button className="lux-action-btn lux-btn-toggle" onClick={() => toggleStatus(user._id)}>
                          {user.status === "Active" ? <FaToggleOn /> : <FaToggleOff />}
                        </button>
                        <button className="lux-action-btn lux-btn-delete" onClick={() => setDeleteId(user._id)}>
                          <DeleteIcon fontSize="small" />
                        </button>
                      </MDBox>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </MDBox>
        </Card>

        {/* ── View Modal ── */}
        <Dialog open={!!selectedUser} onClose={() => setSelectedUser(null)} maxWidth="xs" fullWidth>
          <DialogContent sx={{ p: 4 }}>
            <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond',serif", fontSize: 32, color: COLORS.crimson }}>
                User Details
              </h2>
              <IconButton onClick={() => setSelectedUser(null)} sx={{ background: "#f7f2ef" }}>
                <CloseIcon />
              </IconButton>
            </MDBox>
            <MDBox display="flex" flexDirection="column" gap={2}>
              {[["Name", selectedUser?.name], ["Email", selectedUser?.email], ["Phone", selectedUser?.phone || "—"], ["Status", selectedUser?.status]].map(([label, val]) => (
                <MDBox key={label}>
                  <div style={{ fontSize: 11, color: "#999", fontFamily: "'Poppins',sans-serif", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 15, fontWeight: 600, fontFamily: "'Poppins',sans-serif", color: "#222" }}>{val}</div>
                </MDBox>
              ))}
            </MDBox>
          </DialogContent>
        </Dialog>

        {/* ── Edit Modal ── */}
        <Dialog open={!!editUser} onClose={() => setEditUser(null)} maxWidth="sm" fullWidth>
          <DialogContent sx={{ p: 4 }}>
            <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond',serif", fontSize: 36, color: COLORS.crimson }}>
                Edit User
              </h2>
              <IconButton onClick={() => setEditUser(null)} sx={{ background: "#f7f2ef" }}>
                <CloseIcon />
              </IconButton>
            </MDBox>
            <Grid container spacing={2.5}>
              {[["Name", "name"], ["Email", "email"], ["Phone", "phone"]].map(([label, key]) => (
                <Grid item xs={12} key={key}>
                  <TextField
                    fullWidth
                    label={label}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                </Grid>
              ))}
              <Grid item xs={12}>
                <Button fullWidth sx={sx.dialogSubmitBtn} onClick={handleUpdate}>
                  Update User
                </Button>
              </Grid>
            </Grid>
          </DialogContent>
        </Dialog>

        {/* ── Delete Confirm ── */}
        <Dialog open={!!deleteId} onClose={() => setDeleteId(null)} maxWidth="xs" fullWidth>
          <DialogContent sx={{ p: 4, textAlign: "center" }}>
            <PeopleAltIcon sx={{ fontSize: 56, color: COLORS.crimson, mb: 2 }} />
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: "#222", margin: 0 }}>
              Delete User?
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
