"use client";

import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Heading,
    Input,
    VStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function FounderPage() {
  const [form, setForm] = useState({ name: "", company: "", email: "" });
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  console.log("Founder info:", form);
  // TODO: send form to backend
  router.push("/dashboard");
  };

  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgGradient="linear(to-br, blue.100, white, blue.50)"
      p={6}
    >
      <Box
        maxW="lg"
        w="full"
        p={10}
        boxShadow="2xl"
        borderRadius="2xl"
        bg="white"
      >
        <Heading size="xl" mb={4} textAlign="center" color="blue.700">
          Founder Details
        </Heading>

        <form onSubmit={handleSubmit}>
          <VStack spacing={6}>
            <FormControl isRequired>
              <FormLabel>Name</FormLabel>
              <Input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Company</FormLabel>
              <Input
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Your company name"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Email</FormLabel>
              <Input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email address"
              />
            </FormControl>

            <Button colorScheme="blue" type="submit" width="full">
              Continue
            </Button>
          </VStack>
        </form>
      </Box>
    </Box>
  );
}
