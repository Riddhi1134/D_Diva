/* eslint-disable react/prop-types */
import React, {useEffect,useState,useMemo,} from "react";
import Autocomplete from "@mui/material/Autocomplete";

import {
  Grid,
  Card,
  TextField,
  MenuItem,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Chip,
  InputAdornment,
  Divider,
  CircularProgress,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import StarIcon from "@mui/icons-material/Star";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import DiamondIcon from "@mui/icons-material/Diamond";

import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import MDBox from "components/MDBox";

import {
  getProducts,
  deleteProduct,
  updateProduct,
  createProduct, // ✅ ADD THIS
} from "services/productService";

// ================= GLOBAL CSS =================
const globalStyles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Poppins:wght@300;400;500;600&display=swap');

*{
  box-sizing:border-box;
}

body{
  background:#faf6f2;
}
@media (max-width:900px){

  .filter-box{
    padding:18px;
  }

}


/* FILTER SMOOTHNESS */

.filter-input .MuiOutlinedInput-root{
  transition:
    all 0.25s ease !important;
}

.filter-input .MuiOutlinedInput-root:hover{
  transform: translateY(-1px);
  box-shadow:
    0 4px 14px rgba(0,0,0,0.05);
}

.filter-input .Mui-focused{
  box-shadow:
    0 6px 20px rgba(139,30,63,0.08);
}

.filter-box{
  transition:0.3s ease;
}


.saree-card{
  position:relative;
  overflow:hidden;
  border-radius:24px !important;
  transition:0.35s ease;
  background:#fff !important;
  border:1px solid #f2e8df !important;
  box-shadow:0 6px 24px rgba(0,0,0,0.04) !important;
}

.saree-card:hover{
  transform:translateY(-8px);
  box-shadow:0 20px 45px rgba(0,0,0,0.10) !important;
}

.saree-image-wrap{
  position:relative;
  overflow:hidden;
}

.saree-image{
  width:100%;
  height:380px;
  object-fit:cover;
  transition:0.5s ease;
}

.saree-card:hover .saree-image{
  transform:scale(1.05);
}

.overlay{
  position:absolute;
  inset:0;
  background:linear-gradient(to top, rgba(0,0,0,0.7), transparent 60%);
  opacity:0;
  transition:0.3s ease;
  display:flex;
  align-items:flex-end;
  justify-content:center;
  padding:18px;
  gap:10px;
}

.saree-card:hover .overlay{
  opacity:1;
}

.action-btn{
  border:none;
  outline:none;
  padding:10px 14px;
  border-radius:12px;
  cursor:pointer;
  font-size:13px;
  font-weight:600;
  display:flex;
  align-items:center;
  gap:6px;
  transition:0.3s;
  font-family:'Poppins',sans-serif;
}

.view-btn{
  background:#fff;
  color:#111;
}

.edit-btn{
  background:#d4af37;
  color:#111;
}

.delete-btn{
  background:#8b1e3f;
  color:#fff;
}

.wishlist-btn{
  position:absolute;
  top:14px;
  right:14px;
  z-index:5;
  width:38px;
  height:38px;
  border:none;
  border-radius:50%;
  background:rgba(255,255,255,0.92);
  display:flex;
  align-items:center;
  justify-content:center;
  cursor:pointer;
  transition:0.3s;
}

.category-chip{
  position:absolute;
  top:14px;
  left:14px;
  z-index:5;
  background:linear-gradient(135deg,#d4af37,#f4d978);
  color:#111;
  font-size:11px;
  font-weight:700;
  padding:5px 12px;
  border-radius:999px;
  font-family:'Poppins',sans-serif;
}

.hero-section{
  border-radius:32px;
  padding:40px 32px;
  margin-bottom:28px;
  background:
  linear-gradient(rgba(20,20,20,0.60),rgba(20,20,20,0.60)),
  url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1400&auto=format&fit=crop');
  background-size:cover;
  background-position:center;
}
  @media (max-width:768px){

  .hero-section{
    padding:28px 20px;
  }

  .hero-title{
    font-size:38px;
  }

}

.hero-title{
  font-family:'Cormorant Garamond',serif;
  font-size:52px;
  font-weight:700;
  color:white;
  margin:0;
}

.hero-sub{
  color:rgba(255,255,255,0.75);
  font-family:'Poppins',sans-serif;
  margin-top:10px;
  font-size:14px;
}

.filter-box{
  background:white;
  border-radius:24px;
  padding:24px;
  border:1px solid #f1e7dd;
  box-shadow:0 6px 20px rgba(0,0,0,0.04);
}
.filter-input .MuiOutlinedInput-root{
  height:56px;
  border-radius:14px;
  background:#fff;
}

.filter-input .MuiInputLabel-root{
  font-family:'Poppins',sans-serif;
}

.filter-input .MuiOutlinedInput-input{
  font-family:'Poppins',sans-serif;
}

.filter-input .MuiSelect-select{
  display:flex;
  align-items:center;
}

/* ADD PRODUCT MODAL FIX */
.MuiDialog-paper{
  overflow: visible !important;
}

.MuiDialogContent-root .MuiTextField-root{
  margin-top: 6px;
}

.MuiDialogContent-root .MuiOutlinedInput-root{
  border-radius: 14px !important;
  background: #fff !important;
  min-height: 56px;
  font-family: 'Poppins', sans-serif !important;
}

.MuiDialogContent-root .MuiOutlinedInput-input{
  padding: 16px 14px !important;
  font-family: 'Poppins', sans-serif !important;
}

.MuiDialogContent-root .MuiInputLabel-root{
  font-family: 'Poppins', sans-serif !important;
}

.MuiDialogContent-root .MuiInputBase-multiline{
  padding: 0 !important;
}

.MuiDialogContent-root textarea{
  padding: 16px 14px !important;
}
.p-name{
  font-family:'Cormorant Garamond',serif;
  font-size:24px;
  font-weight:700;
  color:#1d1d1d;
  line-height:1.2;
}

.brand{
  font-family:'Poppins',sans-serif;
  font-size:11px;
  color:#b28a1d;
  font-weight:700;
  letter-spacing:1px;
  text-transform:uppercase;
}

.price{
  font-family:'Cormorant Garamond',serif;
  font-size:28px;
  font-weight:700;
  color:#8b1e3f;
}

.detail-label{
  font-size:11px;
  color:#999;
  font-family:'Poppins',sans-serif;
  text-transform:uppercase;
  margin-bottom:4px;
}

.detail-value{
  font-size:14px;
  font-weight:600;
  color:#222;
  font-family:'Poppins',sans-serif;
}

.pagination-btn{
  min-width:40px !important;
  height:40px !important;
  border-radius:12px !important;
  font-weight:600 !important;
}

.active-page{
  background:#8b1e3f !important;
  color:white !important;
}

.normal-page{
  border:1px solid #eee !important;
}
`;

// ================= FILTER DATA =================
const defaultCategories = [
  "Silk Saree",
  "Cotton Saree",
  "Designer Saree",
  "Party Wear Saree",
  "Wedding Saree",
];

const fabrics = [
  "Silk",
  "Cotton",
  "Georgette",
  "Chiffon",
  "Linen",
  "Banarasi",
];

const colors = [
  "Red",
  "Blue",
  "Pink",
  "Black",
  "Green",
  "Purple",
];

const defaultBrands = [
  "Saree House",
  "Nalli",
  "Kalanjali",
  "Suta",
  "Deepam Silks",
  "Mimosa",
];

// ================= COMPONENT =================
export default function ProductManagement() {
// ✅ ADD THIS HERE
  const [editOpen, setEditOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [editData, setEditData] =
    useState({
      productName: "",
      brand: "",
      category: "",
      fabric: "",
      color: "",
      occasion: "",
      price: "",
      stock: "",
      description: "",
      status: "",
    });
const [form, setForm] = useState({
  productName: "",
  brand: "",
  category: "",
  fabric: "",
  color: "",
  occasion: "",
  price: "",
  stock: "",
  description: "",
  status: "Active",
  image: null,
});
const [editImage, setEditImage] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [brands, setBrands] = useState(defaultBrands);
  const [categories, setCategories] = useState(defaultCategories);
  const [loading, setLoading] = useState(false);

  // FILTER STATES
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("");
  const [fabric, setFabric] = useState("");
  const [color, setColor] = useState("");

  // PAGINATION
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // ================= FETCH PRODUCTS =================
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await getProducts({
        page,
        limit: 8,
        search: debouncedSearch,
        category,
        fabric,
        color,
      });

      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // ================= FETCH =================
  useEffect(() => {
    fetchProducts();
  }, [
  page,
  debouncedSearch,
  category,
  fabric,
  color,
]);

  // ================= RESET PAGE =================
  useEffect(() => {
    setPage(1);
  }, [search, category, fabric, color]);

  useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search);
  }, 500);

  return () => clearTimeout(timer);
}, [search]);

  // ================= DELETE =================
  const handleDelete = async (id) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this saree?"
      );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);

      fetchProducts();

      if (selected?._id === id) {
        setSelected(null);
      }

    } catch (error) {
      console.log(error);
    }
  };

  // ================= WISHLIST =================
  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(
        wishlist.filter((x) => x !== id)
      );
    } else {
      setWishlist([...wishlist, id]);
    }
  };
const getImageUrl = (image) => {
  if (!image) {
    return "https://via.placeholder.com/400x500?text=Saree";
  }

  return `http://localhost:8000/${image}`;
};

// ================= EDIT =================
const handleEditClick = (product) => {
  setEditData({
    productName:
      product.productName || "",
    brand: product.brand || "",
    category:
      product.category || "",
    fabric: product.fabric || "",
    color: product.color || "",
    occasion:
      product.occasion || "",
    price: product.price || "",
    stock: product.stock || "",
    description:
      product.description || "",
    status:
      product.status || "Active",
  });

  setSelected(product);

  setEditOpen(true);
};

// ================= UPDATE =================
const handleUpdateProduct = async () => {
  try {
    const formData = new FormData();

    Object.keys(editData).forEach((key) => {
      formData.append(key, editData[key]);
    });

    if (editImage) {
      formData.append("image", editImage);
    }

    await updateProduct(selected._id, formData);

    setEditOpen(false);
    setEditImage(null);

    fetchProducts();
  } catch (error) {
    console.log(error);
  }
};

//Add New Product

const handleAddProduct = async () => {
  // console.log("BUTTON CLICKED");

  try {
    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });

    // Add new brand dynamically
if (
  form.brand &&
  !brands.includes(form.brand)
) {
  setBrands((prev) => [
    ...prev,
    form.brand,
  ]);
}

// Add new category dynamically
if (
  form.category &&
  !categories.includes(form.category)
) {
  setCategories((prev) => [
    ...prev,
    form.category,
  ]);
}

    // CREATE PRODUCT
    await createProduct(formData);

    // CLOSE MODAL
    setAddOpen(false);

    // RESET FORM
    setForm({
      productName: "",
      brand: "",
      category: "",
      fabric: "",
      color: "",
      occasion: "",
      price: "",
      stock: "",
      description: "",
      status: "Active",
      image: null,
    });

    // REFRESH PRODUCTS
    fetchProducts();

  } catch (err) {
    console.log(err);
  }
};
  // ================= FILTERED =================


  return (
    <DashboardLayout>
      <DashboardNavbar />

      <style>{globalStyles}</style>

      <MDBox
  py={3}
  px={{ xs: 1, sm: 2, md: 3 }}
  sx={{
    width: "100%",
    overflow: "hidden",
  }}
>
        {/* HERO SECTION */}
        <div className="hero-section">
          <MDBox
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap={2}
          >
            <div>
              <MDBox
                display="flex"
                alignItems="center"
                gap={1}
                mb={1}
              >
                <DiamondIcon
                  sx={{ color: "#d4af37" }}
                />

                <span
                  style={{
                    color: "#d4af37",
                    fontFamily: "Poppins",
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: 1,
                  }}
                >
                  PREMIUM COLLECTION
                </span>
              </MDBox>

              <h1 className="hero-title">
                Luxury Saree Collection
              </h1>

              <p className="hero-sub">
                Manage premium ethnic sarees with
                elegant design & seamless experience.
              </p>
            </div>

            <Button
              onClick={() => setAddOpen(true)}
              startIcon={<AddIcon />}
              sx={{
                background:
                  "linear-gradient(135deg,#8b1e3f,#c43d67)",
                color: "#fff",
                borderRadius: "14px",
                px: 3,
                py: 1.4,
                fontWeight: 600,
                textTransform: "none",
                fontFamily: "Poppins",
                "&:hover": {
                  background:
                    "linear-gradient(135deg,#7b1534,#b52d58)",
                },
              }}
            >
              Add New Saree
            </Button>
          </MDBox>
        </div>

        {/* FILTER SECTION */}
        <div className="filter-box">
          <MDBox
            display="flex"
            alignItems="center"
            gap={1}
            mb={3}
          >
            <FilterAltIcon
              sx={{ color: "#8b1e3f" }}
            />

            <span
              style={{
                fontWeight: 600,
                fontFamily: "Poppins",
                color: "#111",
              }}
            >
              Search & Filters
            </span>
          </MDBox>

          <Grid
  container
  spacing={2}
  alignItems="stretch"
>
            {/* SEARCH */}
            <Grid item xs={12} md={4}>
              <TextField
  className="filter-input"
                fullWidth
                label="Search Sarees"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* CATEGORY */}
            <Grid item xs={12} md={2}>
              <TextField
  className="filter-input"
                select
                fullWidth
                label="Category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >
                <MenuItem value="">
                  All
                </MenuItem>

                {categories.map((item) => (
                  <MenuItem
                    key={item}
                    value={item}
                  >
                    {item}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* FABRIC */}
            <Grid item xs={12} md={2}>
              <TextField
  className="filter-input"
                select
                fullWidth
                label="Fabric"
                value={fabric}
                onChange={(e) =>
                  setFabric(e.target.value)
                }
              >
                <MenuItem value="">
                  All
                </MenuItem>

                {fabrics.map((item) => (
                  <MenuItem
                    key={item}
                    value={item}
                  >
                    {item}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* COLOR */}
            <Grid item xs={12} md={2}>
              <TextField
  className="filter-input"
                select
                fullWidth
                label="Color"
                value={color}
                onChange={(e) =>
                  setColor(e.target.value)
                }
              >
                <MenuItem value="">
                  All
                </MenuItem>

                {colors.map((item) => (
                  <MenuItem
                    key={item}
                    value={item}
                  >
                    {item}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* RESET */}
            <Grid
  item
  xs={12}
  md={2}
  display="flex"
>
              <Button
                fullWidth
                sx={{ transition: "0.25s ease",
                  height: "100%",
minHeight: "56px",
                  background: "#8b1e3f",
                  color: "#fff",
                  borderRadius: "12px",
                  fontWeight: 600,
                  textTransform: "none",
                  "&:hover": {
                    background: "#731532",
                  },
                }}
                onClick={() => {
                  setSearch("");
                  setCategory("");
                  setFabric("");
                  setColor("");
                }}
              >
                Reset
              </Button>
            </Grid>
          </Grid>
        </div>

        {/* PRODUCTS */}
        {/* PRODUCTS */}
<MDBox mt={4}>
  {loading ? (
    <MDBox
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      py={10}
      gap={2}
    >
      <CircularProgress
        sx={{
          color: "#8b1e3f",
        }}
      />

      <span
        style={{
          fontFamily: "Poppins",
          color: "#666",
          fontWeight: 500,
        }}
      >
        Loading beautiful sarees...
      </span>
    </MDBox>
  ) : products.length === 0 ? (
    <Card
      sx={{
        borderRadius: "28px",
        padding: "60px 20px",
        textAlign: "center",
        background: "#fff",
        border: "1px solid #f1e7dd",
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.04)",
      }}
    >
      <AutoAwesomeIcon
        sx={{
          fontSize: 70,
          color: "#d4af37",
          mb: 2,
        }}
      />

      <h2
        style={{
          margin: 0,
          fontFamily: "Cormorant Garamond",
          fontSize: "38px",
          color: "#8b1e3f",
        }}
      >
        No Sarees Found
      </h2>

      <p
        style={{
          color: "#777",
          marginTop: "10px",
          fontFamily: "Poppins",
        }}
      >
        Try changing filters or search keywords.
      </p>

      <Button
        onClick={() => {
          setSearch("");
          setCategory("");
          setFabric("");
          setColor("");
        }}
        sx={{
          mt: 3,
          background: "#8b1e3f",
          color: "#fff",
          borderRadius: "12px",
          px: 3,
          textTransform: "none",
          "&:hover": {
            background: "#731532",
          },
        }}
      >
        Reset Filters
      </Button>
    </Card>
  ) : (
    <Grid container spacing={3}>
      {products.map((product) => (
        <Grid
          item
          xs={12}
          sm={6}
          md={6}
lg={4}
xl={3}
          key={product._id}
        >
          <Card className="saree-card">
            <div className="saree-image-wrap">
              <img
                src={getImageUrl(product.image)}
                alt={product.productName}
                className="saree-image"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/400x500?text=Saree";
                }}
              />

              <div className="category-chip">
                {product.category}
              </div>

              <button
                className="wishlist-btn"
                onClick={() =>
                  toggleWishlist(product._id)
                }
              >
                {wishlist.includes(
                  product._id
                ) ? (
                  <FavoriteIcon
                    sx={{
                      color: "#8b1e3f",
                    }}
                  />
                ) : (
                  <FavoriteBorderIcon />
                )}
              </button>

              <div className="overlay">
                <button
                  className="action-btn view-btn"
                  onClick={() =>
                    setSelected(product)
                  }
                >
                  <VisibilityIcon fontSize="small" />
                  View
                </button>

                <button
  className="action-btn edit-btn"
  onClick={() =>
    handleEditClick(product)
  }
>
                  <EditIcon fontSize="small" />
                  Edit
                </button>

                <button
                  className="action-btn delete-btn"
                  onClick={() =>
                    handleDelete(product._id)
                  }
                >
                  <DeleteIcon fontSize="small" />
                </button>
              </div>
            </div>

            <MDBox p={2.2}>
              <div className="brand">
                {product.brand}
              </div>

              <div className="p-name">
                {product.productName}
              </div>

              <MDBox
                display="flex"
                alignItems="center"
                gap={0.5}
                mt={1}
              >
                {Array.from({
                  length: 5,
                }).map((_, i) => (
                  <StarIcon
                    key={i}
                    sx={{
                      fontSize: 16,
                      color:
                        i < 4
                          ? "#d4af37"
                          : "#e0e0e0",
                    }}
                  />
                ))}
              </MDBox>

              <Divider sx={{ my: 1.5 }} />

              <MDBox
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <div className="price">
                  ₹{" "}
                  {product.price?.toLocaleString()}
                </div>

                <Chip
                  label={`${product.stock} left`}
                  size="small"
                  sx={{
                    background:
                      product.stock <= 3
                        ? "#ffe4e4"
                        : "#eef9ef",
                    color:
                      product.stock <= 3
                        ? "#d32f2f"
                        : "#2e7d32",
                    fontWeight: 600,
                  }}
                />
              </MDBox>
            </MDBox>
          </Card>
        </Grid>
      ))}
    </Grid>
  )}
</MDBox>
        {/* PAGINATION */}
        {/* PAGINATION */}
{totalPages > 1 && (
  <MDBox
    mt={5}
    display="flex"
    justifyContent="center"
    alignItems="center"
    gap={1}
    flexWrap="wrap"
  >
    <Button
      disabled={page === 1}
      onClick={() =>
        setPage((prev) => prev - 1)
      }
      sx={{
        borderRadius: "12px",
        textTransform: "none",
      }}
    >
      Prev
    </Button>

    {Array.from(
      { length: totalPages },
      (_, i) => i + 1
    ).map((num) => (
      <Button
        key={num}
        onClick={() => setPage(num)}
        className={`pagination-btn ${
          page === num
            ? "active-page"
            : "normal-page"
        }`}
      >
        {num}
      </Button>
    ))}

    <Button
      disabled={page === totalPages}
      onClick={() =>
        setPage((prev) => prev + 1)
      }
      sx={{
        borderRadius: "12px",
        textTransform: "none",
      }}
    >
      Next
    </Button>
  </MDBox>
)}
        {/* MODAL */}
        <Dialog
          open={Boolean(selected)}
          onClose={() =>
            setSelected(null)
          }
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: "28px",
              overflow: "hidden",
            },
          }}
        >
          {selected && (
            <>
              <IconButton
                onClick={() =>
                  setSelected(null)
                }
                sx={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  zIndex: 10,
                  background: "#fff",
                }}
              >
                <CloseIcon />
              </IconButton>

              <img
                src={getImageUrl(selected.image)}
                alt={
                  selected.productName
                }
                style={{
                  width: "100%",
                  height: 550,
                  objectFit: "cover",
                }}
              />

              <DialogContent
                sx={{ p: 4 }}
              >
                <div className="brand">
                  {selected.brand}
                </div>

                <div
                  style={{
                    fontSize: 42,
                    fontWeight: 700,
                    fontFamily:
                      "Cormorant Garamond",
                    marginBottom: 10,
                  }}
                >
                  {
                    selected.productName
                  }
                </div>

                <div className="price">
                  ₹{" "}
                  {selected.price?.toLocaleString()}
                </div>

                <Grid
                  container
                  spacing={2}
                  mt={1}
                >
                  <Grid item xs={6}>
                    <div className="detail-label">
                      Category
                    </div>

                    <div className="detail-value">
                      {
                        selected.category
                      }
                    </div>
                  </Grid>

                  <Grid item xs={6}>
                    <div className="detail-label">
                      Fabric
                    </div>

                    <div className="detail-value">
                      {
                        selected.fabric
                      }
                    </div>
                  </Grid>

                  <Grid item xs={6}>
                    <div className="detail-label">
                      Color
                    </div>

                    <div className="detail-value">
                      {selected.color}
                    </div>
                  </Grid>

                  <Grid item xs={6}>
                    <div className="detail-label">
                      Stock
                    </div>

                    <div className="detail-value">
                      {
                        selected.stock
                      }{" "}
                      Available
                    </div>
                  </Grid>
                </Grid>
                {/* EDIT MODAL */}


      </DialogContent>
    </>
  )}
</Dialog>

{/* ADD PRODUCT MODAL */}
<Dialog
  open={addOpen}
  onClose={() => setAddOpen(false)}
  maxWidth="md"
  fullWidth
  PaperProps={{
    sx: {
      borderRadius: "24px",
      overflow: "hidden",
    },
  }}
>
  <DialogContent
    sx={{
      p: { xs: 2.5, md: 4 },
      maxHeight: "90vh",
      overflowY: "auto",
    }}
  >
    <MDBox
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      mb={3}
    >
      <div>
        <h2
          style={{
            margin: 0,
            color: "#8b1e3f",
            fontFamily:
              "Cormorant Garamond",
            fontSize: "42px",
            fontWeight: 700,
          }}
        >
          Add New Saree
        </h2>

        <p
          style={{
            marginTop: 6,
            color: "#777",
            fontFamily: "Poppins",
            fontSize: 14,
          }}
        >
          Add elegant saree details to your collection
        </p>
      </div>

      <IconButton
        onClick={() => setAddOpen(false)}
        sx={{
          background: "#f7f2ef",
        }}
      >
        <CloseIcon />
      </IconButton>
    </MDBox>

    <Grid container spacing={2.5}>

      {/* PRODUCT NAME */}
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Product Name"
          value={form.productName}
          onChange={(e) =>
            setForm({
              ...form,
              productName: e.target.value,
            })
          }
        />
      </Grid>

     
{/* BRAND */}
<Grid item xs={6}>
  <Autocomplete
    freeSolo
    options={brands}
    value={form.brand}
    onInputChange={(event, newValue) => {
      setForm({
        ...form,
        brand: newValue,
      });
    }}
    renderInput={(params) => (
      <TextField
        {...params}
        label="Brand"
        fullWidth
      />
    )}
  />
</Grid>



      {/* COLOR */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Color"
          value={form.color}
          onChange={(e) =>
            setForm({
              ...form,
              color: e.target.value,
            })
          }
        />
      </Grid>

      {/* PRICE */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label="Price"
          value={form.price}
          onChange={(e) =>
            setForm({
              ...form,
              price: e.target.value,
            })
          }
        />
      </Grid>

      {/* STOCK */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label="Stock"
          value={form.stock}
          onChange={(e) =>
            setForm({
              ...form,
              stock: e.target.value,
            })
          }
        />
      </Grid>

 {/* CATEGORY */}
<Grid item xs={6}>
  <Autocomplete
    freeSolo
    options={categories}
    value={form.category}
    onInputChange={(event, newValue) => {
      setForm({
        ...form,
        category: newValue,
      });
    }}
    renderInput={(params) => (
      <TextField
        {...params}
        label="Category"
        fullWidth
      />
    )}
  />
</Grid>
      {/* FABRIC */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          select
          label="Fabric"
          value={form.fabric}
          onChange={(e) =>
            setForm({
              ...form,
              fabric: e.target.value,
            })
          }
        >
          {fabrics.map((item) => (
            <MenuItem
              key={item}
              value={item}
            >
              {item}
            </MenuItem>
          ))}
        </TextField>
      </Grid>

      {/* OCCASION */}
      <Grid item xs={12}>
        <TextField
          fullWidth
          select
          label="Occasion"
          value={form.occasion}
          onChange={(e) =>
            setForm({
              ...form,
              occasion: e.target.value,
            })
          }
        >
          <MenuItem value="Wedding">
            Wedding
          </MenuItem>

          <MenuItem value="Party">
            Party
          </MenuItem>

          <MenuItem value="Festival">
            Festival
          </MenuItem>

          <MenuItem value="Casual">
            Casual
          </MenuItem>

          <MenuItem value="Office Wear">
            Office Wear
          </MenuItem>
        </TextField>
      </Grid>

      {/* DESCRIPTION */}
      <Grid item xs={12}>
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Description"
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value,
            })
          }
        />
      </Grid>

      {/* IMAGE */}
      <Grid item xs={12}>
        <Button
          variant="outlined"
          component="label"
          sx={{
            borderRadius: "12px",
            padding: "10px 18px",
            textTransform: "none",
            borderColor: "#d9c7ba",
            color: "#8b1e3f",
            fontWeight: 600,
            fontFamily: "Poppins",
          }}
        >
          Upload Saree Image

          <input
            hidden
            type="file"
            onChange={(e) =>
              setForm({
                ...form,
                image: e.target.files[0],
              })
            }
          />
        </Button>

        {form.image && (
          <span
            style={{
              marginLeft: 12,
              fontFamily: "Poppins",
              color: "#666",
              fontSize: 14,
            }}
          >
            {form.image.name}
          </span>
        )}
      </Grid>

      {/* BUTTON */}
      <Grid item xs={12}>
        <Button
          fullWidth
          onClick={handleAddProduct}
          sx={{
            background:
              "linear-gradient(135deg,#8b1e3f,#c43d67)",
            color: "#fff",
            py: 1.7,
            borderRadius: "14px",
            textTransform: "none",
            fontWeight: 600,
            fontSize: "16px",
            mt: 1,
            "&:hover": {
              background:
                "linear-gradient(135deg,#731532,#a3284d)",
            },
          }}
        >
          Add Product
        </Button>
      </Grid>

    </Grid>
  </DialogContent>
</Dialog>
{/* EDIT PRODUCT MODAL */}
<Dialog
  open={editOpen}
  onClose={() => setEditOpen(false)}
  maxWidth="sm"
  fullWidth
>
  <DialogContent sx={{ p: 4 }}>
    <h2
      style={{
        marginBottom: 20,
        color: "#8b1e3f",
      }}
    >
      Edit Saree
    </h2>

    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Product Name"
          value={editData.productName}
          onChange={(e) =>
            setEditData({
              ...editData,
              productName:
                e.target.value,
            })
          }
        />
      </Grid>

      <Grid item xs={6}>
        <TextField
          fullWidth
          label="Brand"
          value={editData.brand}
          onChange={(e) =>
            setEditData({
              ...editData,
              brand:
                e.target.value,
            })
          }
        />
      </Grid>

      <Grid item xs={6}>
        <TextField
          fullWidth
          label="Color"
          value={editData.color}
          onChange={(e) =>
            setEditData({
              ...editData,
              color:
                e.target.value,
            })
          }
        />
      </Grid>

      <Grid item xs={6}>
        <TextField
          fullWidth
          type="number"
          label="Price"
          value={editData.price}
          onChange={(e) =>
            setEditData({
              ...editData,
              price:
                e.target.value,
            })
          }
        />
      </Grid>

      <Grid item xs={6}>
        <TextField
          fullWidth
          type="number"
          label="Stock"
          value={editData.stock}
          onChange={(e) =>
            setEditData({
              ...editData,
              stock:
                e.target.value,
            })
          }
        />
      </Grid>

      <Grid item xs={12}>
        <input
          type="file"
          onChange={(e) =>
            setEditImage(
              e.target.files[0]
            )
          }
        />
      </Grid>

      <Grid item xs={12}>
        <Button
          fullWidth
          onClick={handleUpdateProduct}
          sx={{
            background: "#8b1e3f",
            color: "#fff",
            py: 1.5,
            borderRadius: "12px",
            textTransform: "none",
            fontWeight: 600,
            "&:hover": {
              background: "#731532",
            },
          }}
        >
          Update Product
        </Button>
      </Grid>
    </Grid>
  </DialogContent>
</Dialog>
      </MDBox>
    </DashboardLayout>
  );
}