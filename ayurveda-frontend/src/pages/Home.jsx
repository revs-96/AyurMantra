import { Box, Heading, Text } from "@chakra-ui/react";

export default function Home() {
  return (
    <Box maxW="container.md" mx="auto" mt={10} p={5}>
      <Heading>Welcome to Ayurveda</Heading>
      <Text mt={3}>Explore the ancient wisdom and modern science of Ayurveda.</Text>
    </Box>
  );
}
