import { Link, Outlet } from "react-router-dom";
import { Button, Box, Flex, Spacer } from "@chakra-ui/react";

export default function Layout() {
  const token = localStorage.getItem("token");

  function logout() {
    localStorage.removeItem("token");
    window.location.href = "/";
  }

  return (
    <Box p={4} borderBottom="1px" borderColor="gray.200">
      <Flex alignItems="center" maxW="container.lg" mx="auto">
        <Box>
          <Link to="/">Ayurveda</Link>
        </Box>
        <Spacer />
        <Box>
          <Link to="/" style={{ marginRight: 15 }}>
            Home
          </Link>
          {token ? (
            <>
              <Link to="/dashboard" style={{ marginRight: 15 }}>
                Dashboard
              </Link>
              <Button size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ marginRight: 15 }}>
                Login
              </Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </Box>
      </Flex>
      <Outlet />
    </Box>
  );
}
