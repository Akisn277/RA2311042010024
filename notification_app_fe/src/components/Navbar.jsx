import { AppBar, Toolbar, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = ({ mode, onToggleTheme }) => {
  return (
    <AppBar position="static" sx={{ mb: 3 }}>
      <Toolbar sx={{ flexWrap: "wrap" }}>

        <Box sx={{ display: "flex", gap: 1, mt: { xs: 1, sm: 0 } }}>
          <Button size="small" color="inherit" component={Link} to="/">
            All
          </Button>
          <Button size="small" color="inherit" component={Link} to="/priority">
            Priority
          </Button>
          <Button size="small" color="inherit" onClick={onToggleTheme}>
            {mode === "light" ? "Dark" : "Light"}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;