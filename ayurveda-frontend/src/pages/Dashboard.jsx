import { Box, Heading } from "@chakra-ui/react";
import BlogList from "../features/Blogs/BlogList";

export default function Dashboard() {
  return (
    <Box maxW="container.md" mx="auto" mt={6} p={5}>
      <Heading mb={6}>Dashboard</Heading>
      <BlogList />
    </Box>
  );
}
