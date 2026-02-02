import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AppHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null; // hide on login page

  return (
    <AppBar position="static">
      <Toolbar>
        {/* App Title */}
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => navigate("/questions")}
        >
          Stack Underflow
        </Typography>

        {/* User Info */}
        <Box display="flex" alignItems="center" gap={2}>
          <Typography variant="body2">
            {user.username}
          </Typography>

          <Button
            color="inherit"
            onClick={() => {
              logout();
              navigate("/");
            }}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
