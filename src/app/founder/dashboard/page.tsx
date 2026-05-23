"use client";
import FilterDrawer, { useFilterDrawer } from "@/components/FilterDrawer";
import PartnerSearch from "@/components/PartnerSearch";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  CircularProgress,
  CircularProgressLabel,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  HStack,
  IconButton,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  useColorModeValue,
  VStack
} from "@chakra-ui/react";
import {
  Bell,
  BookOpen,
  Briefcase,
  Handshake,
  LayoutDashboard,
  LineChart,
  MessageCircle,
  Rocket,
  Target,
  Users
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Option = { label: string; value: string };

// Expanded industries grounded in GICS/NAICS plus common startup verticals
const INDUSTRIES: string[] = [
  // GICS sectors
  "Energy",
  "Materials",
  "Industrials",
  "Consumer Discretionary",
  "Consumer Staples",
  "Health Care",
  "Financials",
  "Information Technology",
  "Communication Services",
  "Utilities",
  "Real Estate",
  // NAICS-style macro + extended verticals
  "Agriculture",
  "Farming",
  "Forestry & Logging",
  "Fisheries & Aquaculture",
  "Mining & Quarrying",
  "Oil & Gas",
  "Construction",
  "Construction Materials",
  "Manufacturing",
  "Food & Beverage Manufacturing",
  "Chemicals",
  "Plastics & Rubber",
  "Metals & Mining",
  "Textiles & Apparel",
  "Paper & Packaging",
  "Wood Products",
  "Automotive",
  "Aerospace & Defense",
  "Machinery & Equipment",
  "Semiconductors & Hardware",
  "Electronics",
  "Electrical Equipment",
  "Logistics & Supply Chain",
  "Transportation",
  "Warehousing",
  "Retail",
  "Wholesale",
  "E‑commerce",
  "Travel & Tourism",
  "Hospitality",
  "Media & Entertainment",
  "Gaming",
  "Telecommunications",
  "Internet & Platforms",
  "Data & Cloud",
  "AI & Machine Learning",
  "Cybersecurity",
  "Robotics",
  "IoT",
  "CleanTech",
  "Renewable Energy",
  "Waste Management",
  "Water & Utilities",
  "EdTech",
  "FinTech",
  "InsurTech",
  "PropTech",
  "HealthTech",
  "BioTech",
  "Pharma",
  "MedTech & Devices",
  "AgriTech",
  "Real Estate Development",
  "Real Estate Services",
  "Professional Services",
  "Legal Services",
  "Accounting & Audit",
  "HR & Staffing",
  "Design & Creative",
  "Marketing & Advertising",
  "Education",
  "Government & Public Sector",
  "Nonprofit & Social Impact",
];

const INDUSTRY_OPTIONS: Option[] = INDUSTRIES.map((i) => ({ label: i, value: i }));

// End‑to‑end startup stages
const STAGES: string[] = [
  "Idea / Concept",
  "Pre‑seed",
  "Prototype / MVP",
  "Friends & Family",
  "Angel",
  "Seed",
  "Post‑Seed / Bridge",
  "Series A",
  "Series B",
  "Series C",
  "Series D+",
  "Growth / Expansion",
  "Pre‑IPO",
  "IPO",
  "M&A / Exit",
  "Bootstrapped",
  "Revenue‑Funded",
];

function StatCard({
  label,
  value,
  color = "blue.600",
}: {
  label: string;
  value: string | number;
  color?: string;
}) {
  const cardBg = useColorModeValue("white", "gray.800");
  return (
    <Card bg={cardBg} shadow="sm" border="1px solid" borderColor="gray.200">
      <CardBody>
        <Stat>
          <StatLabel color="gray.500">{label}</StatLabel>
          <StatNumber color={color} fontSize="2xl">
            {value}
          </StatNumber>
        </Stat>
      </CardBody>
    </Card>
  );
}

/* Partner match card */
function PartnerMatchCard({
  name,
  score,
  summary,
  tags = [],
}: {
  name: string;
  score: number;
  summary: string;
  tags?: string[];
}) {
  const surface = useColorModeValue("white", "gray.800");
  const borderCol = useColorModeValue("gray.200", "gray.700");
  return (
    <Link href={`/partners/${encodeURIComponent(name)}`}>
      <Card
        bg={surface}
        border="1px solid"
        borderColor={borderCol}
        shadow="sm"
        _hover={{ shadow: "md", transform: "translateY(-2px)" }}
        transition="all 0.15s"
        cursor="pointer"
      >
        <CardHeader pb={2}>
          <HStack justify="space-between" align="start">
            <Heading size="md">{name}</Heading>
            <Badge colorScheme={score >= 85 ? "green" : "orange"}>Match {score}%</Badge>
          </HStack>
        </CardHeader>
        <CardBody pt={2}>
          <Text color="gray.600" mb={3}>{summary}</Text>
          <HStack spacing={2} wrap="wrap" mb={4}>
            {tags.map((t) => (
              <Badge key={t} variant="subtle" colorScheme="blue">{t}</Badge>
            ))}
          </HStack>
          <HStack>
            <Button size="sm" colorScheme="blue">Connect</Button>
            <Button size="sm" variant="outline">Shortlist</Button>
          </HStack>
        </CardBody>
      </Card>
    </Link>
  );
}

export default function FounderDashboardPage() {
  const [founderName, setFounderName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const shellBg = useColorModeValue("gray.50", "gray.900");
  const surface = useColorModeValue("white", "gray.800");
  const borderCol = useColorModeValue("gray.200", "gray.700");

  // Company profile completion (wire to real data later)
  const [companyCompletion, setCompanyCompletion] = useState<number>(0); // 0‑100

  // Filter drawer for Find Partners
  const drawer = useFilterDrawer();

  // Optional initials for avatar
  const initials = useMemo(() => {
    if (!founderName) return "F";
    const parts = founderName.trim().split(" ");
    return (parts[0]?.[0] || "F") + (parts[1]?.[0] || "");
  }, [founderName]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("founderProfile");
      if (raw) {
        const parsed = JSON.parse(raw);
        setFounderName(parsed.fullName || "");
        setEmail(parsed.email || "");
      }
      // Get company name from companyProfile
      const companyRaw = localStorage.getItem("companyProfile");
      if (companyRaw) {
        const companyParsed = JSON.parse(companyRaw);
        setCompanyName(companyParsed.companyName || "");
      }
      // Example: pull completion if stored
      const savedCompletion = localStorage.getItem("companyCompletion");
      if (savedCompletion) {
        const val = Number(savedCompletion);
        if (!Number.isNaN(val)) setCompanyCompletion(val);
      }
    } catch {
      // ignore for MVP
    }
  }, []);

  return (
    <Flex minH="100vh" bg={shellBg}>
      {/* LEFT SIDEBAR NAV */}
      <VStack
        w={{ base: "0", md: "260px" }}
        bg={surface}
        borderRight="1px solid"
        borderColor={borderCol}
        py={8}
        spacing={6}
        align="stretch"
        display={{ base: "none", md: "flex" }}
        position="sticky"
        top={0}
        h="100vh"
      >
        <Heading size="md" textAlign="center" color="blue.700">
          Founder Hub
        </Heading>

        <VStack align="stretch" spacing={1} px={3}>
          <Link href="/dashboard">
            <Button variant="ghost" justifyContent="flex-start" leftIcon={<LayoutDashboard size={18} />}>
              Dashboard
            </Button>
          </Link>
          <Link href="/investors">
            <Button variant="ghost" justifyContent="flex-start" leftIcon={<Briefcase size={18} />}>
              Investors
            </Button>
          </Link>
          <Link href="/mentors">
            <Button variant="ghost" justifyContent="flex-start" leftIcon={<Users size={18} />}>
              Mentors
            </Button>
          </Link>
          <Link href="/partners">
            <Button variant="ghost" justifyContent="flex-start" leftIcon={<Handshake size={18} />}>
              Partners
            </Button>
          </Link>
          <Link href="/programs">
            <Button variant="ghost" justifyContent="flex-start" leftIcon={<LineChart size={18} />}>
              Funding Programs
            </Button>
          </Link>
          <Link href="/resources">
            <Button variant="ghost" justifyContent="flex-start" leftIcon={<BookOpen size={18} />}>
              Resources
            </Button>
          </Link>
          <Link href="/community">
            <Button variant="ghost" justifyContent="flex-start" leftIcon={<MessageCircle size={18} />}>
              Community
            </Button>
          </Link>
        </VStack>

          {/* Removed Edit Profile button from sidebar */}
      </VStack>

      {/* MAIN CONTENT */}
      <Flex flex="1" direction="column">
        {/* TOP NAVBAR */}
        <Flex
          px={{ base: 4, md: 8 }}
          py={4}
          borderBottom="1px solid"
          borderColor={borderCol}
          bg={surface}
          align="center"
          justify="space-between"
          position="sticky"
          top={0}
          zIndex={10}
        >
          <Heading size="md" color="blue.700">
            Welcome back, {founderName || "Founder"} 🚀
          </Heading>
          <HStack spacing={2}>
            <IconButton aria-label="Notifications" icon={<Bell size={18} />} variant="ghost" />
            {/* Profile dropdown (settings removed) */}
            <Menu>
              <MenuButton as={IconButton} aria-label="Profile" variant="ghost" borderRadius="full" p={0}>
                <Avatar name={founderName || "Founder"} size="sm">{initials}</Avatar>
              </MenuButton>
              <MenuList>
                <Box px={3} py={2}>
                  <HStack>
                    <Avatar name={founderName || "Founder"} size="sm">{initials}</Avatar>
                    <VStack spacing={0} align="start">
                      <Text fontWeight="medium">{founderName || "Founder"}</Text>
                      <Text fontSize="sm" color="gray.600">{email || "email@domain.com"}</Text>
                    </VStack>
                  </HStack>
                </Box>
                <MenuDivider />
                <MenuItem as={Link} href="/founder/profile/edit">Edit Profile</MenuItem>
                <MenuItem as={Link} href="/settings">Account Settings</MenuItem>
                <MenuDivider />
                <MenuItem as={Link} href="/auth/logout">Logout</MenuItem>
              </MenuList>
            </Menu>
          </HStack>
        </Flex>

        {/* CONTENT CONTAINER */}
        <Box flex="1" py={8}>
          <Container maxW="7xl">
            {/* ROW 1: USP HERO (Find Partners) + Register Company card */}
            <Grid templateColumns={{ base: "1fr", lg: "repeat(12, 1fr)" }} gap={6} mb={8}>
              {/* Left: Find Partners hero */}
              <GridItem colSpan={{ base: 1, lg: 8 }}>
                <Card
                  bgGradient="linear(to-r, blue.100, blue.200)"
                  border="1px solid"
                  borderColor="blue.300"
                  shadow="md"
                >
                  <CardHeader pb={2}>
                    <HStack justify="space-between" align="start">
                      <HStack>
                        <Handshake size={24} color="#2B6CB0" />
                        <Heading size="lg" color="blue.800">
                          Find Partners
                        </Heading>
                      </HStack>
                      <Badge colorScheme="purple" variant="subtle">
                        USP
                      </Badge>
                    </HStack>
                  </CardHeader>
                  <CardBody pt={2}>
                    <Text mb={4} fontSize="md" color="gray.700">
                      Search and match with companies that complement your strengths and needs.
                    </Text>
                    <Box mb={2}>
                      <PartnerSearch onRefine={drawer.onOpen} />
                    </Box>
                    <Link href="/partners">
                      <Button colorScheme="blue" px={6}>Find Partners</Button>
                    </Link>
                    <Text mt={2} fontSize="sm" color="gray.600">
                      Tip: Add Needs & Offerings in the profile to improve match accuracy.
                    </Text>
                  </CardBody>
                </Card>
                {/* Filter Drawer for Find Partners */}
                <FilterDrawer
                  isOpen={drawer.isOpen}
                  onClose={drawer.onClose}
                  industryOptions={INDUSTRY_OPTIONS}
                  stageOptions={STAGES}
                />
              </GridItem>

              {/* Right: Company card - Register or View based on completion */}
              <GridItem colSpan={{ base: 1, lg: 4 }}>
                {companyCompletion === 100 ? (
                  <Card border="1px solid" borderColor={borderCol} bg={surface} shadow="sm">
                    <CardHeader pb={2}>
                      <HStack>
                        <Briefcase size={22} color="#2B6CB0" />
                        <Heading size="md">Your Company</Heading>
                      </HStack>
                    </CardHeader>
                    <CardBody>
                      <VStack align="start" spacing={3}>
                        <HStack>
                          <Box w="60px" h="60px" bg="blue.100" rounded="md" display="flex" alignItems="center" justifyContent="center">
                            {/* Company logo or placeholder */}
                            <Briefcase size={24} color="#2B6CB0" />
                          </Box>
                          <VStack align="start" spacing={0}>
                            <Text fontWeight="semibold">{companyName || "Your Company"}</Text>
                            <Text fontSize="sm" color="gray.600">Active Profile</Text>
                          </VStack>
                        </HStack>
                        <Link href="/founder/company/profile">
                          <Button colorScheme="blue" size="sm" w="full">Your Company</Button>
                        </Link>
                      </VStack>
                    </CardBody>
                  </Card>
                ) : (
                  <Card border="1px solid" borderColor={borderCol} bg={surface} shadow="sm">
                    <CardHeader pb={2}>
                      <HStack>
                        <Briefcase size={22} color="#2B6CB0" />
                        <Heading size="md">Register Company</Heading>
                      </HStack>
                    </CardHeader>
                    <CardBody>
                      <HStack align="center" spacing={4}>
                        <CircularProgress value={companyCompletion} color="blue.500" size="80px" thickness="8px">
                          <CircularProgressLabel>{companyCompletion}%</CircularProgressLabel>
                        </CircularProgress>
                        <VStack align="start" spacing={1} flex="1">
                          <Text fontSize="sm" color="gray.600">
                            Complete the company profile to appear in searches and improve matches.
                          </Text>
                          <Link href="/founder/company/register">
                            <Button colorScheme="blue" size="sm">Continue</Button>
                          </Link>
                        </VStack>
                      </HStack>
                    </CardBody>
                  </Card>
                )}
              </GridItem>
            </Grid>

            {/* TOP MATCHES STRIP: hidden until 100% completion */}
            {companyCompletion === 100 && (
              <VStack spacing={4} align="stretch" mb={6}>
                <HStack justify="space-between">
                  <Heading size="md" color="blue.700">Top Matches</Heading>
                  <Link href="/partners">
                    <Button variant="link" colorScheme="blue">See all</Button>
                  </Link>
                </HStack>

                <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing={6}>
                  <PartnerMatchCard
                    name="NovaStack"
                    score={92}
                    summary="DevOps + GTM support for early‑stage SaaS."
                    tags={["SaaS", "DevOps", "Go‑To‑Market"]}
                  />
                  <PartnerMatchCard
                    name="MedAI Labs"
                    score={86}
                    summary="Clinical data partnerships and AI labeling."
                    tags={["Healthtech", "AI", "Data"]}
                  />
                  <PartnerMatchCard
                    name="GreenRoute"
                    score={81}
                    summary="Last‑mile logistics and cross‑border expansion."
                    tags={["Logistics", "Supply Chain"]}
                  />
                </SimpleGrid>
              </VStack>
            )}

            {/* ROW 2: MAIN GRID (8 + 4) */}
            <Grid templateColumns={{ base: "1fr", lg: "8fr 4fr" }} gap={6} alignItems="start">
              {/* LEFT: Opportunities and Insights */}
              <GridItem>
                <VStack spacing={6} align="stretch">
                  <Heading size="md" color="blue.700">🌟 Opportunities</Heading>

                  <Card border="1px solid" borderColor={borderCol} bg={surface} shadow="sm">
                    <CardHeader>
                      <HStack>
                        <Briefcase size={22} color="#2B6CB0" />
                        <Heading size="md">Potential Investors</Heading>
                      </HStack>
                    </CardHeader>
                    <CardBody>
                      <Text mb={3} color="gray.600">
                        Discover investors who match the industry and stage.
                      </Text>
                      <HStack>
                        <Link href="/investors">
                          <Button colorScheme="blue" size="sm">View Investors</Button>
                        </Link>
                        <Badge colorScheme="green">3 new</Badge>
                      </HStack>
                    </CardBody>
                  </Card>

                  <Card border="1px solid" borderColor={borderCol} bg={surface} shadow="sm">
                    <CardHeader>
                      <HStack>
                        <Users size={22} color="#2B6CB0" />
                        <Heading size="md">Mentors & Advisers</Heading>
                      </HStack>
                    </CardHeader>
                    <CardBody>
                      <Text mb={3} color="gray.600">
                        Connect with experienced mentors to guide the journey.
                      </Text>
                      <Link href="/mentors">
                        <Button colorScheme="blue" size="sm">Find Mentors</Button>
                      </Link>
                    </CardBody>
                  </Card>

                  <Card border="1px solid" borderColor={borderCol} bg={surface} shadow="sm">
                    <CardHeader>
                      <HStack>
                        <LineChart size={22} color="#2B6CB0" />
                        <Heading size="md">Funding Programs</Heading>
                      </HStack>
                    </CardHeader>
                    <CardBody>
                      <Text mb={3} color="gray.600">
                        Apply to accelerators and startup grants.
                      </Text>
                      <Link href="/programs">
                        <Button colorScheme="blue" size="sm">Explore Programs</Button>
                      </Link>
                    </CardBody>
                  </Card>

                  <Card border="1px solid" borderColor={borderCol} bg={surface} shadow="sm">
                    <CardHeader>
                      <HStack>
                        <Rocket size={22} color="#2B6CB0" />
                        <Heading size="md">Insights & Analytics</Heading>
                      </HStack>
                    </CardHeader>
                    <CardBody>
                      <Text mb={3} color="gray.600">
                        Track progress and see the startup journey unfold.
                      </Text>
                      <Link href="/insights">
                        <Button colorScheme="blue" size="sm">View Insights</Button>
                      </Link>
                    </CardBody>
                  </Card>
                </VStack>
              </GridItem>

              {/* RIGHT: Sticky Rail (Refine + Register Company + Next Steps) */}
              <GridItem position="sticky" top="92px" alignSelf="start">
                <VStack spacing={6} align="stretch">
                  {/* Removed Refine Matches from dashboard. Filtering now handled in Find Partners drawer. */}

                  <Heading size="md" color="blue.700">📌 Next Steps</Heading>
                  <Card border="1px solid" borderColor={borderCol} bg={surface} shadow="sm">
                    <CardHeader>
                      <HStack>
                        <Target size={22} color="#2B6CB0" />
                        <Heading size="md">Growth Checklist</Heading>
                      </HStack>
                    </CardHeader>
                    <CardBody>
                      <VStack align="start" spacing={2} mb={3}>
                        <Badge colorScheme="green">Build MVP</Badge>
                        <Badge colorScheme="yellow">Get first 100 users</Badge>
                        <Badge colorScheme="red">Raise seed funding</Badge>
                      </VStack>
                      <Link href="/tasks">
                        <Button colorScheme="blue" size="sm" w="full">
                          View All Tasks
                        </Button>
                      </Link>
                    </CardBody>
                  </Card>

                  <Card border="1px solid" borderColor={borderCol} bg={surface} shadow="sm">
                    <CardHeader>
                      <HStack>
                        <BookOpen size={22} color="#2B6CB0" />
                        <Heading size="md">Resources & Tools</Heading>
                      </HStack>
                    </CardHeader>
                    <CardBody>
                      <Text mb={3} color="gray.600">
                        Get pitch deck templates, legal docs, and more.
                      </Text>
                      <Link href="/resources">
                        <Button colorScheme="blue" size="sm" w="full">
                          Explore Resources
                        </Button>
                      </Link>
                    </CardBody>
                  </Card>

                  <Card border="1px solid" borderColor={borderCol} bg={surface} shadow="sm">
                    <CardHeader>
                      <HStack>
                        <MessageCircle size={22} color="#2B6CB0" />
                        <Heading size="md">Join the Community</Heading>
                      </HStack>
                    </CardHeader>
                    <CardBody>
                      <Text mb={3} color="gray.600">
                        Talk to other founders, share wins and get advice.
                      </Text>
                      <Link href="/community">
                        <Button colorScheme="blue" size="sm" w="full">
                          Join Now
                        </Button>
                      </Link>
                    </CardBody>
                  </Card>
                </VStack>
              </GridItem>
            </Grid>
          </Container>
        </Box>
      </Flex>
    </Flex>
  );
}
