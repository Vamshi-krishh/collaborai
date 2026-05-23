import { Box, Button, FormControl, FormLabel, Heading, Input, Textarea, VStack } from '@chakra-ui/react'
import { useState } from 'react'

export default function Register() {
  const [form, setForm] = useState({ name: '', industry: '', description: '' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => { e.preventDefault(); console.log(form) }

  return (
    <Box maxW="md" mx="auto" mt={16} p={6} boxShadow="lg" borderRadius="2xl">
      <Heading size="lg" mb={6}>Register Your Company</Heading>
      <form onSubmit={handleSubmit}>
        <VStack spacing={4}>
          <FormControl isRequired>
            <FormLabel>Company Name</FormLabel>
            <Input name="name" value={form.name} onChange={handleChange}/>
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Industry</FormLabel>
            <Input name="industry" value={form.industry} onChange={handleChange}/>
          </FormControl>
          <FormControl>
            <FormLabel>Description</FormLabel>
            <Textarea name="description" value={form.description} onChange={handleChange}/>
          </FormControl>
          <Button colorScheme="blue" type="submit">Submit</Button>
        </VStack>
      </form>
      {/* TODO: Add optional logo upload */}
      {/* TODO: Add animated success message on submission */}
    </Box>
  )
}
