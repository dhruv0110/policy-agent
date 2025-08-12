import { useState, useEffect } from "react";
import NextLink from "next/link";
import { useRouter } from "next/router";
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
  Checkbox,
  FormControlLabel,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Email, Lock } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import Cookies from "js-cookie";

// Styled Components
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

const LoginWrapper = styled(Box)(({ theme }) => ({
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

export default function PolicyLoginPage() {
  const { isLoggedIn, login, loading } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  useEffect(() => {
    const rememberedCredentials = Cookies.get("rememberedCredentials");
    if (rememberedCredentials) {
      try {
        const { email: savedEmail, password: savedPassword } = JSON.parse(rememberedCredentials);
        setEmail(savedEmail);
        setPassword(savedPassword);
        setRemember(true);
      } catch {
        Cookies.remove("rememberedCredentials");
      }
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);

    if (remember) {
      Cookies.set("rememberedCredentials", JSON.stringify({ email, password }), {
        expires: 30,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
    } else {
      Cookies.remove("rememberedCredentials");
    }
  };

  if (isLoggedIn) return null;

  return (
    <LoginWrapper>
      <CssBaseline />
      <LeftPanel>
        <StyledPaper elevation={0}>
          <Box sx={{ mb: 3, textAlign: "center", width: "100%" }}>
            <img src="/logo.svg" alt="Company Logo" style={{ width: 100, maxWidth: "60%", display: "block", margin: "0 auto 8px" }} />
            <Typography variant="h6" color="primary">Insurance Agent Manager</Typography>
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>WELCOME BACK</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Sign in to access your policy dashboard</Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              size="medium"
              fullWidth
              label="Email Address"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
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
              autoComplete={remember ? "current-password" : "off"}
              InputProps={{ startAdornment: (<InputAdornment position="start"><Lock color="action" /></InputAdornment>) }}
              required
            />
            <FormControlLabel control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} size="small" color="primary" />} label="Remember my credentials" />
            <Button type="submit" fullWidth variant="contained" disabled={loading} size="large" sx={{ mt: 1, py: 1.5, fontWeight: 700, "&:hover": { boxShadow: 2 } }} startIcon={loading ? <CircularProgress size={20} /> : null}>
              {loading ? "Signing In..." : "SIGN IN"}
            </Button>
            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
              <Link component={NextLink} href="/auth/register" underline="hover" variant="body2" color="primary">Create account</Link>
              <Link component={NextLink} href="/auth/forgot-password" underline="hover" variant="body2" color="primary">Forgot password?</Link>
            </Box>
          </Box>
        </StyledPaper>
      </LeftPanel>
      <RightPanel><IllustrationImg src="/login_side_image.png" alt="login side image" /></RightPanel>
    </LoginWrapper>
  );
}
