import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../api/auth";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Heading,
  Select,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Patient");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await signup({ name, email, password, role });
      navigate("/login");
    } catch {
      setError("Signup failed");
    }
  };

  return (
    <Box maxW="md" mx="auto" mt={10}>
      <Heading mb={6}>Signup</Heading>
      <form onSubmit={handleSubmit}>
        <FormControl mb={4}>
          <FormLabel>Name</FormLabel>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </FormControl>
        <FormControl mb={4}>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </FormControl>
        <FormControl mb={4}>
          <FormLabel>Password</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </FormControl>
        <FormControl mb={4}>
          <FormLabel>Role</FormLabel>
          <Select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Patient">Patient</option>
            <option value="Doctor">Doctor</option>
            <option value="Admin">Admin</option>
          </Select>
        </FormControl>
        {error && (
          <Alert mb={4} status="error">
            <AlertIcon />
            {error}
          </Alert>
        )}
        <Button colorScheme="teal" type="submit" width="full">
          Signup
        </Button>
      </form>
    </Box>
  );
}
