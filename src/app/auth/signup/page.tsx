"use client";

import { CheckCircleIcon, WarningIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Heading,
  Input,
  List,
  ListIcon,
  ListItem,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const hasUpper = /[A-Z]/.test(form.password);
  const hasLower = /[a-z]/.test(form.password);
  const hasNumber = /\d/.test(form.password);
  const hasSpecial = /[!@#$%^&*]/.test(form.password);
  const hasLength = form.password.length >= 8;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted:", form);

    // TODO: call your signup API here
    router.push("/auth/choose-role");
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
        transition="all 0.3s"
        _hover={{ boxShadow: "3xl" }}
      >
        <Heading size="xl" mb={2} textAlign="center" color="blue.700">
          Sign Up
        </Heading>
        <Text fontSize="md" textAlign="center" color="gray.600" mb={8}>
          Create your account to get started
        </Text>

        <form onSubmit={handleSubmit}>
          <VStack spacing={6}>
            <FormControl isRequired>
              <FormLabel>Email</FormLabel>
              <Input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                size="lg"
                borderRadius="lg"
                _hover={{ borderColor: "blue.400" }}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 2px #63b3ed",
                }}
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Password</FormLabel>
              <Input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Enter a strong password"
                size="lg"
                borderRadius="lg"
                _hover={{ borderColor: "blue.400" }}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 2px #63b3ed",
                }}
              />
            </FormControl>

            {isFocused && (
              <List spacing={1} mt={2} alignSelf="stretch">
                <ListItem>
                  <ListIcon
                    as={hasUpper ? CheckCircleIcon : WarningIcon}
                    color={hasUpper ? "green.500" : "red.500"}
                  />
                  At least one uppercase letter
                </ListItem>
                <ListItem>
                  <ListIcon
                    as={hasLower ? CheckCircleIcon : WarningIcon}
                    color={hasLower ? "green.500" : "red.500"}
                  />
                  At least one lowercase letter
                </ListItem>
                <ListItem>
                  <ListIcon
                    as={hasNumber ? CheckCircleIcon : WarningIcon}
                    color={hasNumber ? "green.500" : "red.500"}
                  />
                  At least one number
                </ListItem>
                <ListItem>
                  <ListIcon
                    as={hasSpecial ? CheckCircleIcon : WarningIcon}
                    color={hasSpecial ? "green.500" : "red.500"}
                  />
                  At least one special character (!@#$%^&*)
                </ListItem>
                <ListItem>
                  <ListIcon
                    as={hasLength ? CheckCircleIcon : WarningIcon}
                    color={hasLength ? "green.500" : "red.500"}
                  />
                  Minimum 8 characters
                </ListItem>
              </List>
            )}

            <Button
              colorScheme="blue"
              type="submit"
              size="lg"
              width="full"
              borderRadius="xl"
              _hover={{ transform: "scale(1.03)", boxShadow: "lg" }}
              transition="all 0.2s"
            >
              Sign Up
            </Button>
          </VStack>
        </form>
      </Box>
    </Box>
  );
}
