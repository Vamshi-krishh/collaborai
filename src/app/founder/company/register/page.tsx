"use client";

import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Container,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  Heading,
  HStack,
  Input,
  Select,
  Text,
  Textarea,
  useColorModeValue,
  useToast,
  VStack
} from "@chakra-ui/react";
import { Select as ChakraReactSelect } from "chakra-react-select";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// ---------------- Taxonomy (GICS + NAICS inspired + startup verticals) ----------------
const INDUSTRIES = [
  "Energy","Materials","Industrials","Consumer Discretionary","Consumer Staples","Health Care","Financials","Information Technology","Communication Services","Utilities","Real Estate",
  "Agriculture","Farming","Forestry & Logging","Fisheries & Aquaculture","Mining & Quarrying","Oil & Gas","Construction","Construction Materials","Manufacturing","Food & Beverage Manufacturing","Chemicals","Plastics & Rubber","Metals & Mining","Textiles & Apparel","Paper & Packaging","Wood Products",
  "Automotive","Aerospace & Defense","Machinery & Equipment","Semiconductors & Hardware","Electronics","Electrical Equipment",
  "Logistics & Supply Chain","Transportation","Warehousing","Retail","Wholesale","E‑commerce",
  "Travel & Tourism","Hospitality","Media & Entertainment","Gaming","Telecommunications","Internet & Platforms","Data & Cloud",
  "AI & Machine Learning","Cybersecurity","Robotics","IoT",
  "CleanTech","Renewable Energy","Waste Management","Water & Utilities",
  "EdTech","FinTech","InsurTech","PropTech","HealthTech","BioTech","Pharma","MedTech & Devices","AgriTech",
  "Real Estate Development","Real Estate Services",
  "Professional Services","Legal Services","Accounting & Audit","HR & Staffing","Design & Creative","Marketing & Advertising",
  "Education","Government & Public Sector","Nonprofit & Social Impact",
];

const INDUSTRY_OPTIONS = INDUSTRIES.map((i) => ({ label: i, value: i }));

const STAGES = [
  "Idea / Concept","Pre‑seed","Prototype / MVP","Friends & Family","Angel","Seed","Post‑Seed / Bridge","Series A","Series B","Series C","Series D+","Growth / Expansion","Pre‑IPO","IPO","M&A / Exit","Bootstrapped","Revenue‑Funded",
];

const MODELS = ["B2B","B2C","B2B2C","B2G"];

type CompanyProfile = {
  // Basics
  companyName: string;
  legalName: string;
  foundedYear: string;
  size: string;
  country: string;
  state?: string;
  city?: string;
  website: string;

  // Industry & Stage
  industry?: string | null;
  stage?: string;
  model?: string;
  markets?: string;

  // Business & Compliance
  entityType?: string;
  incorporationCountry?: string;
  incorporationState?: string;
  incorporationDate?: string;
  registrationNumber?: string; // e.g., CIN/UEN/BRN
  taxId?: string; // e.g., GST/VAT
  addressLine1?: string;
  addressLine2?: string;
  postalCode?: string;

  // Product & Traction
  shortPitch?: string;
  description?: string;
  logoUrl?: string;
  productUrl?: string;
  pitchDeckUrl?: string;
  usersMonthly?: string; // e.g., 0-100, 100-1k...
  revenueRange?: string; // e.g., Pre-revenue, <$10k MRR, etc.
  primaryIntegrations?: string; // comma separated

  // Team & Links
  primaryContactName?: string;
  primaryContactRole?: string;
  primaryContactEmail?: string;
  linkedin?: string;
  twitter?: string;
  crunchbase?: string;

  // Partnership & Matchmaking fields
  partnershipNeeds?: string[];     // What you NEED from partners
  partnershipOffers?: string[];    // What you can OFFER to partners  
  targetPartners?: string[];       // Types of companies you want to partner with
  partnershipGoals?: string[];     // Why you want partnerships
  problemStatement?: string;       // What problem do you solve?
  uniqueSolution?: string;         // How are you different?
  targetCustomers?: string;        // Who are your customers?
  businessModel?: string;          // How do you make money?
  competitiveAdvantage?: string;   // What makes you unique?
  growthChallenges?: string;       // What's blocking your growth?
  resourceNeeds?: string[];        // What resources do you lack?
  resourceSurplus?: string[];      // What resources can you share?
};

const REQUIRED_FIELDS = [
  // Minimum for onboarding + matching
  "companyName","foundedYear","size","country","website","industry","stage","legalName","entityType","incorporationCountry","shortPitch",
  // Partnership & Matchmaking required fields
  "partnershipNeeds","partnershipOffers","problemStatement","uniqueSolution","targetCustomers","businessModel"
];

function computeCompletion(profile: CompanyProfile): number {
  const total = REQUIRED_FIELDS.length;
  const filled = REQUIRED_FIELDS.filter((k) => {
    const v = (profile as any)[k];
    return v !== undefined && v !== null && String(v).trim().length > 0;
  }).length;
  return Math.min(100, Math.round((filled / total) * 100 / 5) * 5);
}

export default function RegisterCompanyPage() {
  const toast = useToast();
  const router = useRouter();
  const surface = useColorModeValue("white", "gray.800");
  const borderCol = useColorModeValue("gray.200", "gray.700");

  // Steps: Basics, Industry & Stage, Business & Compliance, Product & Traction, Team & Links, Partnership Goals
  const [step, setStep] = useState<number>(0);
  const steps = ["Basics","Industry & Stage","Business & Compliance","Product & Traction","Team & Links","Partnership Goals"];

  const [profile, setProfile] = useState<CompanyProfile>({
    companyName: "",
    legalName: "",
    foundedYear: "",
    size: "",
    country: "",
    state: "",
    city: "",
    website: "",
    industry: "",
    stage: "",
    model: "",
    markets: "",

    entityType: "",
    incorporationCountry: "",
    incorporationState: "",
    incorporationDate: "",
    registrationNumber: "",
    taxId: "",
    addressLine1: "",
    addressLine2: "",
    postalCode: "",

    shortPitch: "",
    description: "",
    logoUrl: "",
    productUrl: "",
    pitchDeckUrl: "",
    usersMonthly: "",
    revenueRange: "",
    primaryIntegrations: "",

    primaryContactName: "",
    primaryContactRole: "",
    primaryContactEmail: "",
    linkedin: "",
    twitter: "",
    crunchbase: "",
    // Partnership & Matchmaking fields
    partnershipNeeds: [],
    partnershipOffers: [],
    targetPartners: [],
    partnershipGoals: [],
    problemStatement: "",
    uniqueSolution: "",
    targetCustomers: "",
    businessModel: "",
    competitiveAdvantage: "",
    growthChallenges: "",
    resourceNeeds: [],
    resourceSurplus: [],
  });

  //const completion = useMemo(() => computeCompletion(profile), [profile]);
  // const completion = 0;
  const completion = computeCompletion(profile);


  useEffect(() => {
    try {
      const raw = localStorage.getItem("companyProfile");
      if (raw) setProfile((p) => ({ ...p, ...JSON.parse(raw) }));
      const savedCompletion = localStorage.getItem("companyCompletion");
      if (savedCompletion) {
        // keep dashboard ring consistent during edits
        // do not overwrite during form unless submit
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("companyProfile", JSON.stringify(profile));
      localStorage.setItem("companyCompletion", String(completion));
    } catch {}
  }, [profile, completion]);

  const onChange = (key: keyof CompanyProfile) => (e: any) => {
    const value = e?.target ? e.target.value : e;
    setProfile((p) => ({ ...p, [key]: value }));
  };

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const saveDraft = () => toast({ title: "Draft saved", status: "info", duration: 2000, isClosable: true });

  const submit = () => {
    try {
      localStorage.setItem("companyProfile", JSON.stringify(profile));
      localStorage.setItem("companyCompletion", "100");
    } catch {}
    toast({ title: "Company onboarded", description: "Profile completed and discoverable.", status: "success", duration: 3000, isClosable: true });
    router.push("/dashboard");
  };

  return (
    <Box bg={useColorModeValue("gray.50","gray.900")} minH="100vh" py={10}>
      <Container maxW="6xl">
        <VStack align="stretch" spacing={6}>
          <Heading size="lg" color="blue.700">Register Company</Heading>
          <Text color="gray.600">Provide key details so the company can be verified and matched with ideal partners. </Text>

          {/* Stepper */}
          <Card bg={surface} border="1px solid" borderColor={borderCol}>
            <CardBody>
              <HStack justify="space-between" align="center" flexWrap="wrap" gap={3}>
                <HStack spacing={3} flexWrap="wrap">
                  {steps.map((label, idx) => (
                    <HStack key={label} spacing={2}>
                      <Box
                        w="28px" h="28px" rounded="full"
                        bg={idx <= step ? "blue.500" : "gray.300"}
                        color="white" display="flex" alignItems="center" justifyContent="center" fontSize="sm"
                      >
                        {idx + 1}
                      </Box>
                      <Text fontSize="sm" color={idx === step ? "blue.600" : "gray.600"}>{label}</Text>
                      {idx < steps.length - 1 && <Divider orientation="vertical" />}
                    </HStack>
                  ))}
                </HStack>
                <HStack>
                  <Text fontSize="sm" color="gray.600">Completion:</Text>
                  <Text fontWeight="bold" color={completion === 100 ? "green.500" : "blue.600"}>{completion}%</Text>
                </HStack>
              </HStack>
            </CardBody>
          </Card>

          {/* Panel */}
          <Card bg={surface} border="1px solid" borderColor={borderCol}>
            <CardHeader>
              <Heading size="md">{steps[step]}</Heading>
            </CardHeader>
            <CardBody>
              {/* Step 0: Basics */}
              {step === 0 && (
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
                  <FormControl isRequired>
                    <FormLabel>Company Name</FormLabel>
                    <Input value={profile.companyName} onChange={onChange("companyName")} placeholder="e.g., GreenRoute Pvt Ltd" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Legal Name</FormLabel>
                    <Input value={profile.legalName} onChange={onChange("legalName")} placeholder="Registered legal entity" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Founded Year</FormLabel>
                    <Input type="number" value={profile.foundedYear} onChange={onChange("foundedYear")} placeholder="e.g., 2024" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Team Size</FormLabel>
                    <Select value={profile.size} onChange={onChange("size")} placeholder="Select team size">
                      <option>1–5</option><option>6–10</option><option>11–25</option><option>26–50</option><option>51–100</option><option>101–250</option><option>250+</option>
                    </Select>
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Country</FormLabel>
                    <Input value={profile.country} onChange={onChange("country")} placeholder="e.g., India" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>State/Province</FormLabel>
                    <Input value={profile.state || ""} onChange={onChange("state")} placeholder="e.g., Karnataka" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>City</FormLabel>
                    <Input value={profile.city || ""} onChange={onChange("city")} placeholder="e.g., Bengaluru" />
                  </FormControl>
                  <FormControl isRequired gridColumn={{ base: "span 1", md: "span 2" }}>
                    <FormLabel>Website</FormLabel>
                    <Input value={profile.website} onChange={onChange("website")} placeholder="https://example.com" />
                  </FormControl>
                </Grid>
              )}

              {/* Step 1: Industry & Stage */}
              {step === 1 && (
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
                  <FormControl isRequired gridColumn={{ base: "span 1", md: "span 2" }}>
                    <FormLabel>Industry</FormLabel>
                    <ChakraReactSelect
                      isClearable isSearchable
                      options={INDUSTRY_OPTIONS}
                      placeholder="Search or select industry"
                      value={profile.industry ? { label: profile.industry, value: profile.industry } : null}
                      onChange={(opt) => setProfile((p) => ({ ...p, industry: opt ? (opt as any).value : "" }))}
                    />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Stage</FormLabel>
                    <Select value={profile.stage} onChange={onChange("stage")} placeholder="Select stage">
                      {STAGES.map((s) => (<option key={s} value={s}>{s}</option>))}
                    </Select>
                  </FormControl>
                  <FormControl>
                    <FormLabel>Business Model</FormLabel>
                    <Select value={profile.model} onChange={onChange("model")} placeholder="Select model">
                      {MODELS.map((m) => (<option key={m} value={m}>{m}</option>))}
                    </Select>
                  </FormControl>
                  <FormControl gridColumn={{ base: "span 1", md: "span 2" }}>
                    <FormLabel>Primary Markets</FormLabel>
                    <Input value={profile.markets || ""} onChange={onChange("markets")} placeholder="e.g., India, SEA, EMEA" />
                  </FormControl>
                </Grid>
              )}

              {/* Step 2: Business & Compliance */}
              {step === 2 && (
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
                  <FormControl isRequired>
                    <FormLabel>Entity Type</FormLabel>
                    <Select value={profile.entityType || ""} onChange={onChange("entityType")} placeholder="Select entity type">
                      <option>Private Limited / LLC</option>
                      <option>Partnership / LLP</option>
                      <option>Sole Proprietorship</option>
                      <option>Public Limited</option>
                      <option>Nonprofit</option>
                      <option>Other</option>
                    </Select>
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Incorporation Country</FormLabel>
                    <Input value={profile.incorporationCountry || ""} onChange={onChange("incorporationCountry")} placeholder="e.g., India" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Incorporation State</FormLabel>
                    <Input value={profile.incorporationState || ""} onChange={onChange("incorporationState")} placeholder="e.g., Karnataka" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Incorporation Date</FormLabel>
                    <Input type="date" value={profile.incorporationDate || ""} onChange={onChange("incorporationDate")} />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Registration Number</FormLabel>
                    <Input value={profile.registrationNumber || ""} onChange={onChange("registrationNumber")} placeholder="e.g., CIN/UEN/BRN" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Tax ID</FormLabel>
                    <Input value={profile.taxId || ""} onChange={onChange("taxId")} placeholder="e.g., GST/VAT" />
                  </FormControl>
                  <FormControl gridColumn={{ base: "span 1", md: "span 2" }}>
                    <FormLabel>Address Line 1</FormLabel>
                    <Input value={profile.addressLine1 || ""} onChange={onChange("addressLine1")} placeholder="Street address" />
                  </FormControl>
                  <FormControl gridColumn={{ base: "span 1", md: "span 2" }}>
                    <FormLabel>Address Line 2</FormLabel>
                    <Input value={profile.addressLine2 || ""} onChange={onChange("addressLine2")} placeholder="Area, landmark" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Postal Code</FormLabel>
                    <Input value={profile.postalCode || ""} onChange={onChange("postalCode")} placeholder="ZIP / PIN" />
                  </FormControl>
                </Grid>
              )}

              {/* Step 3: Product & Traction */}
              {step === 3 && (
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
                  <FormControl isRequired gridColumn={{ base: "span 1", md: "span 2" }}>
                    <FormLabel>Short Pitch</FormLabel>
                    <Input value={profile.shortPitch || ""} onChange={onChange("shortPitch")} placeholder="One line value prop" />
                  </FormControl>
                  <FormControl gridColumn={{ base: "span 1", md: "span 2" }}>
                    <FormLabel>Company Description</FormLabel>
                    <Textarea value={profile.description || ""} onChange={onChange("description")} rows={6} placeholder="What problem do you solve, for whom, and how?" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Logo URL</FormLabel>
                    <Input value={profile.logoUrl || ""} onChange={onChange("logoUrl")} placeholder="https://.../logo.png" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Product URL</FormLabel>
                    <Input value={profile.productUrl || ""} onChange={onChange("productUrl")} placeholder="https://app.example.com" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Pitch Deck URL</FormLabel>
                    <Input value={profile.pitchDeckUrl || ""} onChange={onChange("pitchDeckUrl")} placeholder="https://.../deck.pdf" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Monthly Active Users</FormLabel>
                    <Select value={profile.usersMonthly || ""} onChange={onChange("usersMonthly")} placeholder="Select range">
                      <option>Pre‑launch</option><option>0–100</option><option>100–1k</option><option>1k–10k</option><option>10k–100k</option><option>100k+</option>
                    </Select>
                  </FormControl>
                  <FormControl>
                    <FormLabel>Revenue (MRR)</FormLabel>
                    <Select value={profile.revenueRange || ""} onChange={onChange("revenueRange")} placeholder="Select range">
                      <option value="Pre‑revenue">Pre‑revenue</option>
                      <option value="< $10k">&lt; $10k</option>
                      <option value="$10k–$50k">$10k–$50k</option>
                      <option value="$50k–$200k">$50k–$200k</option>
                      <option value="$200k+">$200k+</option>
                    </Select>
                  </FormControl>
                  <FormControl gridColumn={{ base: "span 1", md: "span 2" }}>
                    <FormLabel>Primary Integrations</FormLabel>
                    <Input value={profile.primaryIntegrations || ""} onChange={onChange("primaryIntegrations")} placeholder="e.g., Stripe, HubSpot, Slack (comma separated)" />
                  </FormControl>
                </Grid>
              )}

              {/* Step 4: Team & Links */}
              {step === 4 && (
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
                  <FormControl isRequired>
                    <FormLabel>Primary Contact Name</FormLabel>
                    <Input value={profile.primaryContactName || ""} onChange={onChange("primaryContactName")} placeholder="Full name" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Primary Contact Role</FormLabel>
                    <Input value={profile.primaryContactRole || ""} onChange={onChange("primaryContactRole")} placeholder="e.g., CEO, Co‑founder" />
                  </FormControl>
                  <FormControl isRequired gridColumn={{ base: "span 1", md: "span 2" }}>
                    <FormLabel>Primary Contact Email</FormLabel>
                    <Input type="email" value={profile.primaryContactEmail || ""} onChange={onChange("primaryContactEmail")} placeholder="name@company.com" />
                  </FormControl>
                  <FormControl>
                    <FormLabel>LinkedIn</FormLabel>
                    <Input value={profile.linkedin || ""} onChange={onChange("linkedin")} placeholder="https://linkedin.com/company/..." />
                  </FormControl>
                  <FormControl>
                    <FormLabel>X / Twitter</FormLabel>
                    <Input value={profile.twitter || ""} onChange={onChange("twitter")} placeholder="https://x.com/..." />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Crunchbase</FormLabel>
                    <Input value={profile.crunchbase || ""} onChange={onChange("crunchbase")} placeholder="https://www.crunchbase.com/organization/..." />
                  </FormControl>
                </Grid>
              )}

              {/* Step 5: Partnership & Collaboration */}
              {step === 5 && (
                <VStack spacing={6} align="stretch">
                  <Text fontSize="lg" fontWeight="600" color="blue.700" mb={4}>
                    🤝 Help us find your perfect business partners by telling us about your collaboration goals
                  </Text>
                  <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={6}>
                    {/* Partnership Needs */}
                    <FormControl gridColumn={{ base: "span 1", md: "span 2" }}>
                      <FormLabel fontWeight="600">What do you NEED from potential partners? *</FormLabel>
                      <Text fontSize="sm" color="gray.600" mb={3}>Select all that apply - this helps us match you with companies that can provide what you need</Text>
                      <VStack align="start">
                        <Flex wrap="wrap" gap={2}>
                          {[
                            'New customers/markets', 'Technical expertise', 'Manufacturing capacity', 
                            'Distribution channels', 'Funding/Investment', 'Marketing reach',
                            'Product integration', 'Operational resources', 'Industry expertise',
                            'Geographic expansion', 'Innovation/R&D', 'Cost reduction'
                          ].map((need) => (
                            <Button
                              key={need}
                              size="sm"
                              variant={profile.partnershipNeeds?.includes(need) ? 'solid' : 'outline'}
                              colorScheme="blue"
                              onClick={() => {
                                const current = profile.partnershipNeeds || [];
                                const updated = current.includes(need) 
                                  ? current.filter(n => n !== need)
                                  : [...current, need];
                                setProfile(p => ({ ...p, partnershipNeeds: updated }));
                              }}
                              borderRadius="full"
                              m={1}
                            >
                              {need}
                            </Button>
                          ))}
                        </Flex>
                      </VStack>
                    </FormControl>

                    {/* Partnership Offers */}
                    <FormControl gridColumn={{ base: "span 1", md: "span 2" }}>
                      <FormLabel fontWeight="600">What can you OFFER to potential partners? *</FormLabel>
                      <Text fontSize="sm" color="gray.600" mb={3}>Select what you can provide - this helps us match you with companies that need your strengths</Text>
                      <VStack align="start">
                        <Flex wrap="wrap" gap={2}>
                          {[
                            'Customer access', 'Technical expertise', 'Manufacturing capacity',
                            'Distribution network', 'Brand recognition', 'Marketing channels',
                            'Product integration', 'Operational expertise', 'Industry knowledge',
                            'Geographic presence', 'Innovation capabilities', 'Cost advantages'
                          ].map((offer) => (
                            <Button
                              key={offer}
                              size="sm"
                              variant={profile.partnershipOffers?.includes(offer) ? 'solid' : 'outline'}
                              colorScheme="green"
                              onClick={() => {
                                const current = profile.partnershipOffers || [];
                                const updated = current.includes(offer) 
                                  ? current.filter(o => o !== offer)
                                  : [...current, offer];
                                setProfile(p => ({ ...p, partnershipOffers: updated }));
                              }}
                              borderRadius="full"
                              m={1}
                            >
                              {offer}
                            </Button>
                          ))}
                        </Flex>
                      </VStack>
                    </FormControl>

                    {/* Problem & Solution */}
                    <FormControl isRequired>
                      <FormLabel>What problem do you solve?</FormLabel>
                      <Textarea 
                        value={profile.problemStatement || ""} 
                        onChange={onChange("problemStatement")} 
                        placeholder="Describe the main problem your customers face before using your solution..."
                        rows={3}
                      />
                    </FormControl>
                    <FormControl isRequired>
                      <FormLabel>How are you different?</FormLabel>
                      <Textarea 
                        value={profile.uniqueSolution || ""} 
                        onChange={onChange("uniqueSolution")} 
                        placeholder="What makes your solution unique compared to alternatives..."
                        rows={3}
                      />
                    </FormControl>

                    {/* Target Customers */}
                    <FormControl isRequired>
                      <FormLabel>Who are your ideal customers?</FormLabel>
                      <Textarea 
                        value={profile.targetCustomers || ""} 
                        onChange={onChange("targetCustomers")} 
                        placeholder="Describe your target customer segments, company sizes, industries..."
                        rows={3}
                      />
                    </FormControl>

                    {/* Business Model */}
                    <FormControl isRequired>
                      <FormLabel>How do you make money?</FormLabel>
                      <Select value={profile.businessModel || ""} onChange={onChange("businessModel")} placeholder="Select revenue model">
                        <option value="Subscription/SaaS">Subscription/SaaS</option>
                        <option value="One-time purchase">One-time purchase</option>
                        <option value="Transaction fees">Transaction fees</option>
                        <option value="Commission">Commission</option>
                        <option value="Licensing">Licensing</option>
                        <option value="Advertising">Advertising</option>
                        <option value="Freemium">Freemium</option>
                        <option value="Marketplace">Marketplace</option>
                        <option value="Other">Other</option>
                      </Select>
                    </FormControl>

                    {/* Growth Challenges */}
                    <FormControl gridColumn={{ base: "span 1", md: "span 2" }}>
                      <FormLabel>What's your biggest growth challenge?</FormLabel>
                      <Textarea 
                        value={profile.growthChallenges || ""} 
                        onChange={onChange("growthChallenges")} 
                        placeholder="What's preventing you from growing faster? (e.g., need more customers, lack technical expertise, limited funding...)"
                        rows={3}
                      />
                    </FormControl>

                    {/* Partnership Goals */}
                    <FormControl gridColumn={{ base: "span 1", md: "span 2" }}>
                      <FormLabel>Partnership Success Goals</FormLabel>
                      <Text fontSize="sm" color="gray.600" mb={3}>What would make a partnership successful for you?</Text>
                      <VStack align="start">
                        <Flex wrap="wrap" gap={2}>
                          {[
                            'Increase revenue', 'Access new markets', 'Reduce costs', 
                            'Accelerate innovation', 'Improve product offering', 'Scale operations',
                            'Share risks', 'Learn new capabilities', 'Expand globally'
                          ].map((goal) => (
                            <Button
                              key={goal}
                              size="sm"
                              variant={profile.partnershipGoals?.includes(goal) ? 'solid' : 'outline'}
                              colorScheme="purple"
                              onClick={() => {
                                const current = profile.partnershipGoals || [];
                                const updated = current.includes(goal) 
                                  ? current.filter(g => g !== goal)
                                  : [...current, goal];
                                setProfile(p => ({ ...p, partnershipGoals: updated }));
                              }}
                              borderRadius="full"
                              m={1}
                            >
                              {goal}
                            </Button>
                          ))}
                        </Flex>
                      </VStack>
                    </FormControl>
                  </Grid>
                </VStack>
              )}
            </CardBody>
          </Card>

          {/* Actions */}
          <Flex justify="space-between">
            <HStack>
              <Button variant="outline" onClick={saveDraft}>Save Draft</Button>
            </HStack>
            <HStack>
              {step > 0 && <Button onClick={back}>Back</Button>}
              {step < steps.length - 1 && <Button colorScheme="blue" onClick={next}>Continue</Button>}
              {step === steps.length - 1 && (
                <Button colorScheme="blue" onClick={submit} isDisabled={computeCompletion(profile) < 80}>
                  Submit & Finish
                </Button>
              )}
            </HStack>
          </Flex>

          <Text fontSize="sm" color="gray.500">
            Submissions mark completion as 100% for MVP; connect server validation and persistence later.
          </Text>
        </VStack>
      </Container>
    </Box>
  );
}