"use client";

import CongratsScreen from "@/components/CongratsScreen";
import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Heading,
    Input,
    Text,
    Textarea,
    VStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Select from "react-select";

const industries = [
  { value: "Artificial Intelligence", label: "Artificial Intelligence" },
  { value: "Fintech", label: "Fintech" },
  { value: "Healthtech", label: "Healthtech" },
  { value: "Edtech", label: "Edtech" },
  { value: "E-commerce", label: "E-commerce" },
  { value: "Agritech", label: "Agritech" },
  { value: "Biotech", label: "Biotech" },
  { value: "SaaS", label: "SaaS" },
  { value: "Blockchain", label: "Blockchain" },
  { value: "CleanTech", label: "CleanTech" },
  { value: "Logistics", label: "Logistics" },
  { value: "Media", label: "Media" },
  { value: "Gaming", label: "Gaming" },
  { value: "Travel & Tourism", label: "Travel & Tourism" },
  { value: "Cybersecurity", label: "Cybersecurity" },
  { value: "Robotics", label: "Robotics" },
  { value: "Other", label: "Other" },
];

export default function FounderPage() {
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    companyWebsite: "",
    email: "",
    industry: "",
    description: "",
  });
  const [showCongrats, setShowCongrats] = useState(false);
  const router = useRouter();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleIndustryChange = (selected: any) => {
    setForm({ ...form, industry: selected?.value || "" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Founder onboarding data:", form);

    // Save to localStorage so the dashboard can access it
    localStorage.setItem("founderProfile", JSON.stringify(form));

    // Show Congrats screen
    setShowCongrats(true);
  };

  if (showCongrats) {
    return <CongratsScreen redirectTo="/founder/dashboard" />;
  }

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
        p={{ base: 6, md: 10 }}
        boxShadow="2xl"
        borderRadius="2xl"
        bg="white"
        transition="all 0.3s"
        _hover={{ boxShadow: "3xl" }}
      >
        <Heading size="lg" mb={2} textAlign="center" color="blue.700">
          Build Your Founder Profile
        </Heading>
        <Text
          fontSize={{ base: "md", md: "lg" }}
          textAlign="center"
          color="gray.600"
          maxW="md"
          mx="auto"
          mb={6}
        >
          One step closer to connecting with investors, mentors, and partners.
        </Text>

        <form onSubmit={handleSubmit}>
          <VStack spacing={{ base: 4, md: 5 }}>
            <FormControl isRequired>
              <FormLabel>Full Name *</FormLabel>
              <Input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                borderRadius="lg"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Company Name *</FormLabel>
              <Input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                placeholder="Your startup/company name"
                borderRadius="lg"
              />
            </FormControl>

            <FormControl>
              <FormLabel>Company Website</FormLabel>
              <Input
                name="companyWebsite"
                value={form.companyWebsite}
                onChange={handleChange}
                placeholder="https://example.com"
                borderRadius="lg"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Email *</FormLabel>
              <Input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your email address"
                borderRadius="lg"
              />
            </FormControl>

            <FormControl>
              <FormLabel>Industry</FormLabel>
              <Select
                options={industries}
                onChange={handleIndustryChange}
                placeholder="Select or search your industry"
                isSearchable
                styles={{
                  control: (provided) => ({
                    ...provided,
                    borderRadius: "0.5rem",
                    borderColor: "#CBD5E0",
                  }),
                }}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Short Description of Your Startup</FormLabel>
              <Textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="What problem does your startup solve?"
                borderRadius="lg"
              />
            </FormControl>

            <Button
              colorScheme="blue"
              type="submit"
              width="full"
              size="lg"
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
