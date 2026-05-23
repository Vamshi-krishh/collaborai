"use client";
import { Box, Button, Heading, Text, VStack } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function FounderWelcomePage() {
  const router = useRouter();
  const [founderName, setFounderName] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("founderProfile");
    if (raw) {
      const parsed = JSON.parse(raw);
      setFounderName(parsed.fullName || "");
    }
  }, []);

  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgGradient="linear(to-br, blue.100, white, blue.50)"
      p={6}
    >
      <VStack spacing={5} textAlign="center" maxW="lg">
        <Heading size="2xl" color="blue.700">
          Welcome, {founderName || "Founder"} 🎉
        </Heading>
        <Text fontSize="lg" color="gray.600">
          You’re one step closer to connecting with investors, mentors, and
          partners who can help your startup grow.
        </Text>
        <Button
          colorScheme="blue"
          size="lg"
          borderRadius="xl"
          onClick={() => router.push("/founder/dashboard")}
        >
          Go to My Founder Dashboard
        </Button>
      </VStack>
    </Box>
  );
}
