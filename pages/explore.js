import { Box, Heading, Input, SimpleGrid, Text, VStack } from '@chakra-ui/react'

export default function Explore() {
  return (
    <Box maxW="6xl" mx="auto" mt={16} p={4}>
      <Heading mb={8}>Explore Companies</Heading>
      <Input placeholder="Search by name or industry" mb={6} />
      {/* TODO: Filter/search functionality */}
      <SimpleGrid columns={[1, 2, 3]} spacing={6}>
        {/* TODO: Map through all companies */}
        <Box p={6} boxShadow="md" borderRadius="xl">
          <VStack align="start" spacing={2}>
            <Text fontWeight="bold">Sample Company</Text>
            <Text fontSize="sm">Industry: AI</Text>
            <Text>Description goes here...</Text>
          </VStack>
        </Box>
      </SimpleGrid>
    </Box>
  )
}
