import { useState, useEffect } from "react";
import { getBlogs } from "../api/blog";
import {
  Box,
  Heading,
  Text,
  Stack,
  Spinner,
  Center,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getBlogs()
      .then((res) => {
        setBlogs(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load blogs");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Center mt={10}>
        <Spinner size="xl" />
      </Center>
    );
  }

  if (error) {
    return (
      <Alert status="error" mt={10}>
        <AlertIcon />
        {error}
      </Alert>
    );
  }

  if (blogs.length === 0) {
    return <Text mt={10}>No blogs found.</Text>;
  }

  return (
    <Stack spacing={5} mt={6}>
      <Heading>Blogs</Heading>
      {blogs.map((blog) => (
        <Box
          key={blog.id}
          p={5}
          shadow="md"
          borderWidth="1px"
          borderRadius="md"
          bg="gray.50"
        >
          <Heading fontSize="xl">{blog.title}</Heading>
          <Text mt={2}>{blog.content}</Text>
        </Box>
      ))}
    </Stack>
  );
}
