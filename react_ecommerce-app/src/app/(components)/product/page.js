"use client";
import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
  Button,
  CircularProgress,
} from "@mui/material";
import InventoryIcon from "@mui/icons-material/Inventory";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import AddIcon from "@mui/icons-material/Add";
import { getProducts } from "@/app/(services)/product";
import AddProduct from "./addProduct";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false); // modal control

  // ✅ Fetch all products
  const fetchData = async () => {
    const data = await getProducts();
    if (data) setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <Box sx={{ textAlign: "center", mt: 10 }}>
        <CircularProgress />
        <Typography variant="body1" sx={{ mt: 2 }}>
          Loading products...
        </Typography>
      </Box>
    );
  }

  return (
    <Container sx={{ py: 5, position: "relative" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#2c3e50" }}>
          🛍 Product List
        </Typography>

        {/* Add Product Button */}
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
          sx={{
            borderRadius: "20px",
            textTransform: "none",
            fontWeight: "bold",
            px: 3,
          }}
        >
          Add Product +
        </Button>
      </Box>

      {/* Product Grid */}
      <Grid container spacing={4} justifyContent="center">
        {products.length > 0 ? (
          products.map((prod) => (
            <Grid item key={prod.id} xs={12} sm={6} md={4} lg={3}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3,
                  boxShadow: 3,
                  transition: "0.3s",
                  "&:hover": {
                    boxShadow: 6,
                    transform: "translateY(-5px)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={prod.image_url || "https://via.placeholder.com/300"}
                  alt={prod.name}
                  sx={{ height: 200, objectFit: "cover" }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h6" sx={{ fontWeight: "bold" }}>
                    {prod.name}
                  </Typography>

                  <Chip label={prod.category} color="primary" size="small" sx={{ mb: 1 }} />

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {prod.description}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: 1,
                    }}
                  >
                    <Typography
                      variant="h6"
                      color="success.main"
                      sx={{ display: "flex", alignItems: "center" }}
                    >
                      <CurrencyRupeeIcon fontSize="small" />
                      {prod.price}
                    </Typography>

                    <Typography
                      variant="body2"
                      color={prod.stock > 0 ? "text.secondary" : "error"}
                      sx={{ display: "flex", alignItems: "center" }}
                    >
                      <InventoryIcon fontSize="small" sx={{ mr: 0.5 }} />
                      {prod.stock > 0 ? `${prod.stock} in stock` : "Out of stock"}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography variant="h6" color="text.secondary">
            No products available
          </Typography>
        )}
      </Grid>

      {/* Add Product Modal Component */}
      <AddProduct
        open={open}
        handleClose={() => setOpen(false)}
        onProductAdded={fetchData}
      />
    </Container>
  );
};

export default ProductPage;
