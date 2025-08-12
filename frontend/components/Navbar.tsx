import Link from "next/link";
import { useAuth } from "../hooks/useAuth";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  CircularProgress,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: "#007bff",
  boxShadow: "none",
  position: "sticky",
  top: 0,
  zIndex: theme.zIndex.appBar,
}));

const NavTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  color: "#fff",
  textDecoration: "none",
  fontSize: "1.25rem",
  "&:hover": { opacity: 0.9 },
}));

const Navbar = () => {
  const { logout, loading, isLoggedIn } = useAuth();

  return (
    <StyledAppBar>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Brand */}
        <Link href="/" passHref style={{ textDecoration: "none" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
         <img
              src="/logo.svg"
              alt="Company Logo"
              style={{ width: 70, maxWidth: "60%", display: "block", margin: "0 auto 8px" }}
            />
          <NavTitle variant="h6">Policy Agent</NavTitle>
        </Box>
        </Link>

        {/* Nav actions */}
        <Box sx={{ display: "flex", gap: 2 }}>
          {isLoggedIn ? (
            <Button
              onClick={logout}
              variant="contained"
              sx={{
                backgroundColor: "#fff",
                color: "#007bff",
                fontWeight: 600,
                "&:hover": { backgroundColor: "#f0f0f0" },
              }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={20} sx={{ color: "#007bff" }} />
              ) : (
                "Logout"
              )}
            </Button>
          ) : (
            <>
              <Link href="/auth/login" passHref>
                <Button
                  variant="outlined"
                  sx={{
                    color: "#fff",
                    borderColor: "#fff",
                    fontWeight: 600,
                    "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
                  }}
                >
                  Login
                </Button>
              </Link>
              <Link href="/auth/register" passHref>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#fff",
                    color: "#007bff",
                    fontWeight: 600,
                    "&:hover": { backgroundColor: "#f0f0f0" },
                  }}
                >
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
};

export default Navbar;
