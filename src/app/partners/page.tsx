"use client";
import { Box, HStack, Tag, TagCloseButton, TagLabel } from "@chakra-ui/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function PartnersPage() {
  const params = useSearchParams();
  const router = useRouter();
  const safeParams = params ?? new URLSearchParams();
  const industry = safeParams.get("industry");
  const stage = safeParams.get("stage");
  const region = safeParams.get("region");

  const remove = (key: string) => {
  const q = new URLSearchParams((params ?? new URLSearchParams()).toString());
    q.delete(key);
    router.push(`/partners?${q.toString()}`);
  };

  return (
    <Box px={{ base: 4, md: 8 }} py={6}>
      <HStack spacing={2} mb={4}>
        {industry && (
          <Tag colorScheme="blue"><TagLabel>{industry}</TagLabel><TagCloseButton onClick={() => remove("industry")} /></Tag>
        )}
        {stage && (
          <Tag colorScheme="purple"><TagLabel>{stage}</TagLabel><TagCloseButton onClick={() => remove("stage")} /></Tag>
        )}
        {region && (
          <Tag colorScheme="green"><TagLabel>{region}</TagLabel><TagCloseButton onClick={() => remove("region")} /></Tag>
        )}
      </HStack>

      {/* TODO: fetch suggestions with these filters and render cards */}
      {/* Keep an empty-state card rather than 0-results page */}
    </Box>
  );
}
