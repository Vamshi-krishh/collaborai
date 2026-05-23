"use client";

import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Heading,
    Select,
    Text,
    VStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ChooseRolePage() {
  const [role, setRole] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;

    console.log("Selected role:", role);

    // Navigate based on selected role
    switch (role) {
      case "founder":
        router.push("/auth/roles/founder");
        break;
      case "vc":
        router.push("/auth/roles/vc");
        break;
      case "mentor":
        router.push("/auth/roles/mentor");
        break;
      case "service":
        router.push("/auth/roles/service");
        break;
      case "student":
        router.push("/auth/roles/student");
        break;
      case "post-graduate":
        router.push("/auth/roles/post-graduate");
        break;
      case "employee":
        router.push("/auth/roles/employee");
        break;
      default:
        router.push("/dashboard"); // fallback
    }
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
          Who Are You?
        </Heading>
        <Text fontSize="md" textAlign="center" color="gray.600" mb={8}>
          Select your role to personalize your experience
        </Text>

        <form onSubmit={handleSubmit}>
          <VStack spacing={8}>
            <FormControl isRequired>
              <FormLabel fontWeight="semibold">Select your role</FormLabel>
              <Select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                borderRadius="lg"
                size="lg"
                _hover={{ borderColor: "blue.400" }}
                _focus={{ borderColor: "blue.500", boxShadow: "0 0 0 2px #63b3ed" }}
              >
                <option value="" disabled hidden>
                  Choose an option
                </option>
                <option value="founder">Founder / Startup</option>
                <option value="vc">Investor / VC</option>
                <option value="mentor">Mentor / Advisor</option>
                <option value="service">Service Provider</option>
                <option value="student">Student</option>
                <option value="post-graduate">Post-graduate</option>
                <option value="employee">Employee</option>
              </Select>
            </FormControl>

            <Button
              type="submit"
              colorScheme="blue"
              width="full"
              size="lg"
              isDisabled={!role}
              borderRadius="xl"
              _hover={{ transform: "scale(1.03)", boxShadow: "lg" }}
              transition="all 0.2s"
            >
              Continue
            </Button>
          </VStack>
        </form>
      </Box>
    </Box>
  );
}
