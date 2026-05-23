// src/app/dashboard/page.tsx
"use client";

import CompanyCard from "@/components/CompanyCard";
import {
    Badge,
    Box,
    Container,
    Heading,
    HStack,
    SimpleGrid,
    Text,
} from "@chakra-ui/react";
import Link from "next/link";
import { useEffect, useState } from "react";

type Company = {
  id: number | string;
  name: string;
  description: string;
  logo: string;
  website: string;
  industry?: string;
};

export default function DashboardPage() {
  const [founderName, setFounderName] = useState<string>("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("founderProfile");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.fullName) setFounderName(parsed.fullName);
      }
    } catch {
      // ignore for MVP
    }
  }, []);

  // Sample company data — replace with real API data later
  const companies: Company[] = [
    {
      id: 1,
      name: "TechNova Solutions",
      description: "Innovative tech solutions for startups and enterprises.",
      logo: "/images/technova.png",
      website: "https://technova.com",
      industry: "SaaS",
    },
    {
      id: 2,
      name: "GreenLeaf Services",
      description: "Sustainable and eco-friendly business solutions.",
      logo: "/images/greenleaf.png",
      website: "https://greenleaf.com",
      industry: "CleanTech",
    },
    {
      id: 3,
      name: "FinEdge Capital",
      description: "Providing venture funding and advisory services.",
      logo: "/images/finedge.png",
      website: "https://finedgecapital.com",
      industry: "Fintech",
    },
  ];

  return (
    <Box
      minH="100vh"
      py={16}
      bgGradient="linear(to-br, blue.100, white, blue.50)"
    >
      <Container maxW="7xl">
        <Heading size="2xl" mb={2} textAlign="center" color="blue.700">
          Explore Companies
        </Heading>
        <Text textAlign="center" color="gray.600" mb={10}>
          {founderName ? `Welcome, ${founderName}.` : "Welcome."} Discover partners that match the vision.
        </Text>

        {companies.length === 0 ? (
          <Box textAlign="center" py={20}>
            <Heading size="md" mb={2}>No recommendations yet</Heading>
            <Text color="gray.600">
              Check back soon or browse all companies from the menu.
            </Text>
          </Box>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
            {companies.map((company) => (
              <Link key={company.id} href={`/companies/${company.id}`}>
                {/* CompanyCard props: name, description, logo, website */}
                <Box as="article">
                  <CompanyCard
                    name={company.name}
                    description={company.description}
                    logo={company.logo}
                    website={company.website}
                  />
                  {company.industry && (
                    <HStack mt={2} px={2}>
                      <Badge colorScheme="blue">{company.industry}</Badge>
                    </HStack>
                  )}
                </Box>
              </Link>
            ))}
          </SimpleGrid>
        )}
      </Container>
    </Box>
  );
}
