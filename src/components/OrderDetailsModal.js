import React from "react";
import PropTypes from "prop-types";

// @mui
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  Divider,
  Card,
  CardContent,
  Chip,
} from "@mui/material";

const OrderDetailsModal = ({
  open,
  handleClose,
  order,
}) => {
  if (!order) return null;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
    >
      {/* HEADER */}
      <DialogTitle
        sx={{
          background:
            "linear-gradient(90deg, #800000 0%, #a52a2a 100%)",
          color: "white",
          fontWeight: "bold",
        }}
      >
        Order Details
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        {/* CUSTOMER INFO */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Customer Information
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography>
                  <strong>Name:</strong>{" "}
                  {order.shippingAddress?.fullName}
                </Typography>
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography>
                  <strong>Phone:</strong>{" "}
                  {order.shippingAddress?.phone}
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <Typography>
                  <strong>Address:</strong>{" "}
                  {order.shippingAddress?.address},{" "}
                  {order.shippingAddress?.city},{" "}
                  {order.shippingAddress?.state} -{" "}
                  {order.shippingAddress?.pincode}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* PRODUCTS */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Ordered Products
            </Typography>

            <Divider sx={{ mb: 2 }} />

            {order.products?.map((item, index) => (
              <Grid
                container
                spacing={2}
                key={index}
                alignItems="center"
                sx={{
                  mb: 2,
                  borderBottom: "1px solid #eee",
                  pb: 2,
                }}
              >
                <Grid item xs={3}>
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.name}
                    width="80"
                    height="80"
                    style={{
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                </Grid>

                <Grid item xs={9}>
                  <Typography fontWeight="bold">
                    {item.name}
                  </Typography>

                  <Typography>
                    Quantity: {item.quantity}
                  </Typography>

                  <Typography>
                    Price: ₹{item.price}
                  </Typography>
                </Grid>
              </Grid>
            ))}
          </CardContent>
        </Card>

        {/* PAYMENT INFO */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Payment Information
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography>
                  <strong>Payment Method:</strong>{" "}
                  {order.paymentMethod}
                </Typography>
              </Grid>

              <Grid item xs={12} md={6}>
                <Chip
                  label={order.paymentStatus}
                  color={
                    order.paymentStatus === "Paid"
                      ? "success"
                      : "warning"
                  }
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* PRICE DETAILS */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Price Details
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Typography>
              <strong>Items Price:</strong> ₹
              {order.itemsPrice}
            </Typography>

            <Typography>
              <strong>Shipping:</strong> ₹
              {order.shippingPrice}
            </Typography>

            <Typography>
              <strong>Tax:</strong> ₹
              {order.taxPrice}
            </Typography>

            <Typography
              variant="h6"
              sx={{ mt: 2 }}
            >
              <strong>Total:</strong> ₹
              {order.totalPrice}
            </Typography>
          </CardContent>
        </Card>
      </DialogContent>

      {/* FOOTER */}
      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={handleClose}
          variant="contained"
          sx={{
            backgroundColor: "#800000",
            "&:hover": {
              backgroundColor: "#5c0000",
            },
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

OrderDetailsModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,

  order: PropTypes.shape({
    paymentMethod: PropTypes.string,
    paymentStatus: PropTypes.string,

    itemsPrice: PropTypes.number,
    shippingPrice: PropTypes.number,
    taxPrice: PropTypes.number,
    totalPrice: PropTypes.number,

    shippingAddress: PropTypes.shape({
      fullName: PropTypes.string,
      phone: PropTypes.string,
      address: PropTypes.string,
      city: PropTypes.string,
      state: PropTypes.string,
      pincode: PropTypes.string,
    }),

    products: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        image: PropTypes.string,
        quantity: PropTypes.number,
        price: PropTypes.number,
      })
    ),
  }),
};

export default OrderDetailsModal;