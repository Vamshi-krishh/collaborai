"use client";

import { Box, Heading, Image, Link, Text, VStack } from "@chakra-ui/react";

interface CompanyCardProps {
  name: string;
  description: string;
  logo: string;
  website: string;
}

export default function CompanyCard({
  name,
  description,
  logo,
  website,
}: CompanyCardProps) {
  return (
    <Box
      p={6}
      bg="white"
      rounded="xl"
      shadow="md"
      transition="all 0.3s"
      _hover={{ shadow: "xl", transform: "translateY(-2px)" }}
    >
      <VStack spacing={4} align="start">
        <Image src={logo} alt={name} boxSize="60px" objectFit="contain" />
        <Heading size="md">{name}</Heading>
        <Text color="gray.600">{description}</Text>
        <Link href={website} color="blue.500" isExternal>
          Visit Website
        </Link>
      </VStack>
    </Box>
  );
}
