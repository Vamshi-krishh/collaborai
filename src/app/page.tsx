"use client";

import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Icon,
  Image,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import Link from "next/link";
import {
  FaComments,
  FaGlobe,
  FaHandshake,
  FaLightbulb,
  FaRocket,
  FaSearch,
  FaUserPlus,
  FaUsers,
  FaUserTie
} from "react-icons/fa";

export default function LandingPage() {
  const accentColor = useColorModeValue("blue.600", "blue.400");

  return (
    <Box
      position="relative"
      minH="100vh"
      overflowX="hidden"
      bgGradient="linear(to-br, blue.100, white, blue.50)"
    >
      {/* Fixed top-left logo */}
      <Box
        position="fixed"
        top={4}
        left={4}
        display="flex"
        alignItems="center"
        zIndex={20}
        cursor="pointer"
      >
        <Image
          src="/images/collaborLogo.png"
          alt="Collabor Logo"
          boxSize="40px"
          mr={2}
          objectFit="contain"
        />
        <Text fontWeight="extrabold" fontSize="lg" color={accentColor}>
          Collabor
        </Text>
      </Box>

      <Box ml={{ base: 0, md: "120px" }} position="relative" zIndex={5}>
        {/* Hero Section */}
        <Flex
          direction={{ base: "column", md: "row" }}
          align="center"
          justify="space-between"
          py={24}
          px={{ base: 6, md: 12 }}
          maxW="7xl"
          mx="auto"
        >
          <VStack flex="1" spacing={6} align="flex-start" maxW={{ md: "lg" }}>
            <Heading
              as="h1"
              size="4xl"
              lineHeight="shorter"
              fontWeight="extrabold"
              color={accentColor}
            >
              Connect. Collaborate. Grow.
            </Heading>
            <Text fontSize="xl" color="gray.700">
              Join thousands of founders, investors, and professionals building
              meaningful partnerships across industries.
            </Text>
            <Stack direction={{ base: "column", sm: "row" }} spacing={4}>
              <Link href="/auth/signup" passHref legacyBehavior>
                <Button
                  colorScheme="blue"
                  size="lg"
                  as="a"
                  _hover={{ transform: "scale(1.05)" }}
                >
                  Get Started
                </Button>
              </Link>
            </Stack>
          </VStack>
        </Flex>

        {/* Features Section */}
        <Container maxW="6xl" py={20}>
          <Heading size="xl" textAlign="center" mb={12} color={accentColor}>
            Why Collabor?
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
            <FeatureCard
              icon={FaHandshake}
              title="Find Partners"
              description="Discover companies that complement your skills and services."
            />
            <FeatureCard
              icon={FaUsers}
              title="Build Connections"
              description="Expand your professional network across multiple industries."
            />
            <FeatureCard
              icon={FaRocket}
              title="Accelerate Growth"
              description="Collaborate and grow faster with trusted business partners."
            />
          </SimpleGrid>
        </Container>

        {/* How It Works Section */}
        <Box bg="blue.50" py={20}>
          <Container maxW="6xl" textAlign="center">
            <Heading size="xl" mb={8} color={accentColor}>
              How It Works
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
              <VStack>
                <Icon as={FaUserPlus} boxSize={12} color={accentColor} mb={4} />
                <Heading size="md">Sign Up</Heading>
                <Text>Create your profile and tell us what you need.</Text>
              </VStack>
              <VStack>
                <Icon as={FaSearch} boxSize={12} color={accentColor} mb={4} />
                <Heading size="md">Discover</Heading>
                <Text>Find companies and partners that match your goals.</Text>
              </VStack>
              <VStack>
                <Icon as={FaComments} boxSize={12} color={accentColor} mb={4} />
                <Heading size="md">Collaborate</Heading>
                <Text>Connect, communicate, and grow together.</Text>
              </VStack>
            </SimpleGrid>
          </Container>
        </Box>

        {/* Testimonials Section */}
        <Container maxW="5xl" py={20}>
          <Heading size="xl" textAlign="center" mb={12} color={accentColor}>
            What Our Users Say
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
            <TestimonialCard
              quote="Collabor helped us connect with the perfect partners to accelerate our growth."
              author="Priya R., Founder"
            />
            <TestimonialCard
              quote="An invaluable tool for discovering investors who truly understand our vision."
              author="Ravi K., Startup CEO"
            />
            <TestimonialCard
              quote="Easy to use and powerful platform for professional networking."
              author="Neha S., Marketing Lead"
            />
          </SimpleGrid>
        </Container>

        {/* Choose Your Role Section */}
        <Box bg="white" py={20}>
          <Container maxW="6xl" textAlign="center">
            <Heading size="xl" mb={10} color={accentColor}>
              Choose Your Role
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 4 }} spacing={8}>
              <RoleCard
                icon={FaLightbulb}
                title="Founder / Startup"
                link="/auth/signup?role=founder"
              />
              <RoleCard
                icon={FaUserTie}
                title="Investor / VC"
                link="/auth/signup?role=vc"
              />
              <RoleCard
                icon={FaUsers}
                title="Mentor / Advisor"
                link="/auth/signup?role=mentor"
              />
              <RoleCard
                icon={FaGlobe}
                title="Others"
                link="/auth/signup?role=others"
              />
            </SimpleGrid>
          </Container>
        </Box>
      </Box>
    </Box>
  );
}

function FeatureCard({ icon, title, description }: any) {
  const accentColor = useColorModeValue("blue.600", "blue.400");
  return (
    <VStack
      p={8}
      bg={useColorModeValue("white", "gray.700")}
      borderRadius="xl"
      boxShadow="md"
      align="center"
      textAlign="center"
      role="group"
      transition="all 0.3s"
      _hover={{ boxShadow: "2xl", transform: "translateY(-4px)" }}
    >
      <Icon as={icon} boxSize={12} mb={4} color={accentColor} />
      <Heading size="md">{title}</Heading>
      <Text color="gray.600">{description}</Text>
    </VStack>
  );
}

function TestimonialCard({ quote, author }: any) {
  return (
    <Box
      p={6}
      bg={useColorModeValue("white", "gray.700")}
      rounded="xl"
      boxShadow="md"
      textAlign="center"
      _hover={{ boxShadow: "xl", transform: "translateY(-3px)" }}
      transition="all 0.3s"
    >
      <Text fontStyle="italic" mb={4}>
        "{quote}"
      </Text>
      <Text fontWeight="bold">{author}</Text>
    </Box>
  );
}

function RoleCard({ icon, title, link }: any) {
  const accentColor = useColorModeValue("blue.600", "blue.400");
  return (
    <Link href={link} passHref legacyBehavior>
      <Box
        as="a"
        p={6}
        borderWidth="1px"
        borderRadius="xl"
        boxShadow="md"
        textAlign="center"
        transition="all 0.3s"
        _hover={{
          boxShadow: "xl",
          transform: "scale(1.05)",
          bg: useColorModeValue("blue.50", "gray.800"),
        }}
      >
        <Icon as={icon} boxSize={10} mb={4} color={accentColor} />
        <Text fontSize="lg" fontWeight="bold">
          {title}
        </Text>
      </Box>
    </Link>
  );
}
