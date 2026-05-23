"use client";

import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface CongratsScreenProps {
  message?: string;
  redirectTo: string;
  delay?: number; // in milliseconds
}

export default function CongratsScreen({
  message = "Congratulations! 🎉",
  redirectTo,
  delay = 3000,
}: CongratsScreenProps) {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push(redirectTo);
    }, delay);
    return () => clearTimeout(timer);
  }, [router, redirectTo, delay]);

  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgGradient="linear(to-br, blue.100, white, blue.50)"
      p={6}
    >
      <VStack spacing={4} textAlign="center">
        <Heading size="xl" color="blue.700">
          {message}
        </Heading>
        <Text fontSize="md" color="gray.600">
          Preparing your founder profile...
        </Text>
      </VStack>
    </Box>
  );
}
