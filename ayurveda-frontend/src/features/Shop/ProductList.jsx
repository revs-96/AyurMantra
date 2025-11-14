import { useState, useEffect } from "react";
import axios from "axios";
import { Box, Heading, SimpleGrid, Text } from "@chakra-ui/react";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/v1/shop/products")
      .then((res) => setProducts(res.data))
      .catch(console.error);
  }, []);

  return (
    <Box maxW="container.md" mx="auto" mt={10}>
      <Heading mb={5}>Products</Heading>
      <SimpleGrid columns={2} spacing={5}>
        {products.map((product) => (
          <Box key={product.id} p={4} borderWidth="1px" borderRadius="md" bg="gray.50">
            <Text fontWeight="bold">{product.name}</Text>
            <Text>{product.description}</Text>
            <Text>${product.price.toFixed(2)}</Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
