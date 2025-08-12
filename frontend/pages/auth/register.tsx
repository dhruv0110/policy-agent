import { useState } from "react";
import NextLink from "next/link";
import { useAuth } from "../../hooks/useAuth";
import {
  Box,
  Button,
  TextField,
  Typography,
  CssBaseline,
  Paper,
  InputAdornment,
  Link,
  CircularProgress,
} from "@mui/material";
import { Email, Lock, Person } from "@mui/icons-material";
import { styled } from "@mui/material/styles";

const StyledPaper = styled(Paper)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: theme.spacing(4),
  width: "100%",
  maxWidth: 420,
  boxSizing: "border-box",
  [theme.breakpoints.down("sm")]: {
    maxWidth: "92vw",
    padding: theme.spacing(2),
  },
}));

const RegisterWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  height: "100vh",
  backgroundColor: "#f5f7fb",
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
  },
}));

const LeftPanel = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#ffffff",
  height: "100%",
}));

const RightPanel = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: theme.spacing(3),
  height: "100%",
  background: "linear-gradient(180deg,#eaf6ff 0%, #dff0ff 100%)",
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

const IllustrationImg = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  pointerEvents: "none",
  userSelect: "none",
});

export default function PolicyRegisterPage() {
  const { register, loading } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(email, password);
  };

  return (
    <RegisterWrapper>
      <CssBaseline />
      <LeftPanel>
        <StyledPaper elevation={0}>
          <Box sx={{ mb: 3, textAlign: "center", width: "100%" }}>
            <img src="/logo.svg" alt="Company Logo" style={{ width: 100, maxWidth: "60%", display: "block", margin: "0 auto 8px" }} />
            <Typography variant="h6" color="primary">Insurance Agent Manager</Typography>
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>CREATE ACCOUNT</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Fill in your details to get started</Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              size="medium"
              fullWidth
              label="Full Name"
              variant="outlined"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              InputProps={{ startAdornment: (<InputAdornment position="start"><Person color="action" /></InputAdornment>) }}
              required
            />
            <TextField
              size="medium"
              fullWidth
              label="Email Address"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{ startAdornment: (<InputAdornment position="start"><Email color="action" /></InputAdornment>) }}
              required
            />
            <TextField
              size="medium"
              fullWidth
              label="Password"
              variant="outlined"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{ startAdornment: (<InputAdornment position="start"><Lock color="action" /></InputAdornment>) }}
              required
            />
            <Button type="submit" fullWidth variant="contained" disabled={loading} size="large" sx={{ mt: 1, py: 1.5, fontWeight: 700, "&:hover": { boxShadow: 2 } }} startIcon={loading ? <CircularProgress size={20} /> : null}>
              {loading ? "Registering..." : "SIGN UP"}
            </Button>
            <Box sx={{ textAlign: "center", mt: 2 }}>
              <Typography variant="body2">
                Already have an account?{" "}
                <Link component={NextLink} href="/auth/login" underline="hover" variant="body2" color="primary">Sign in</Link>
              </Typography>
            </Box>
          </Box>
        </StyledPaper>
      </LeftPanel>
      <RightPanel><IllustrationImg src="/login_side_image.png" alt="register side image" /></RightPanel>
    </RegisterWrapper>
  );
}
