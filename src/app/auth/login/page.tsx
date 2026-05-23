"use client";
import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Heading,
    Input,
    Text,
    VStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      // TODO: POST form to /api/auth/login, retrieve user info and role
      // For example:
      // const response = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify(form) });
      // const data = await response.json();

      // Simulate user response
      const user = {
        role: null, // Change as needed for testing: e.g. "founder", "vc", "employee"
      };

      if (!user.role) {
        router.push("/choose-role");
      } else {
        router.push("/dashboard");
      }
    } catch {
      setError("Invalid login credentials.");
    }
    setIsSubmitting(false);
  };

  return (
    <Box maxW="md" mx="auto" mt={16} p={6} boxShadow="lg" borderRadius="2xl">
      <Heading size="lg" mb={6}>Log In</Heading>
      <form onSubmit={handleSubmit}>
        <VStack spacing={4}>
          <FormControl isRequired>
            <FormLabel>Email</FormLabel>
            <Input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              autoComplete="email"
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Password</FormLabel>
            <Input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </FormControl>
          {error && <Text color="red.500">{error}</Text>}
          <Button colorScheme="blue" type="submit" isLoading={isSubmitting}>
            Log In
          </Button>
        </VStack>
      </form>
    </Box>
  );
}
