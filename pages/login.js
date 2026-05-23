import { Box, Button, FormControl, FormLabel, Heading, Input, VStack } from '@chakra-ui/react'

export default function Login() {
  return (
    <Box maxW="sm" mx="auto" mt={20} p={6} boxShadow="lg" borderRadius="2xl">
      <Heading mb={6} size="lg">Login</Heading>
      <form>
        <VStack spacing={4}>
          <FormControl isRequired>
            <FormLabel>Email</FormLabel>
            <Input type="email" placeholder="Enter your email" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Password</FormLabel>
            <Input type="password" placeholder="Enter your password" />
          </FormControl>
          <Button colorScheme="blue" type="submit">Login</Button>
        </VStack>
      </form>
      {/* TODO: Add forgot password link */}
      {/* TODO: Add OAuth login options (Google/GitHub) */}
    </Box>
  )
}
