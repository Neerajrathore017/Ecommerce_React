"use client";
import { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { loginUser } from "@/(services)/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    try {
      setLoading(true);
      const data = await loginUser(email, password);
      console.log("Login payload:", { email, password });
      router.push("/product");
      alert(`Welcome ${data.email || email}!`);
    } catch (err) {
      alert("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 400,
        margin: "100px auto",
        padding: 3,
        boxShadow: 3,
        borderRadius: 2,
        textAlign: "center",
      }}
    >
      <Typography variant="h5" mb={2}>
        Login
      </Typography>

      <TextField
        label="Email"
        fullWidth
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? "Signing in..." : "Sign In"}
      </Button>

      {/* ✅ Added below: link to Register page */}
      <Typography variant="body2" sx={{ mt: 2 }}>
        Don’t have an account?{" "}
        <Button
          color="primary"
          onClick={() => router.push("/register")}
          sx={{ textTransform: "none", padding: 0 }}
        >
          Sign Up
        </Button>
      </Typography>
    </Box>
  );
}
