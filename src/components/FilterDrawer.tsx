"use client";
import {
    Button, Drawer, DrawerBody,
    DrawerCloseButton,
    DrawerContent, DrawerHeader, DrawerOverlay,
    HStack,
    Select,
    useColorModeValue,
    useDisclosure,
    VStack
} from "@chakra-ui/react";
import { Select as ChakraReactSelect } from "chakra-react-select";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

type Option = { label: string; value: string };

export function useFilterDrawer() {
  return useDisclosure();
}

export default function FilterDrawer({
  isOpen,
  onClose,
  industryOptions,
  stageOptions,
}: {
  isOpen: boolean;
  onClose: () => void;
  industryOptions: Option[];
  stageOptions: string[];
}) {
  const router = useRouter();
  const params = useSearchParams();
  const safeParams = params ?? new URLSearchParams();

  const [industry, setIndustry] = useState<Option | null>(() => {
    const v = safeParams.get("industry");
    return v ? { label: v, value: v } : null;
  });
  const [stage, setStage] = useState<string>(safeParams.get("stage") || "");
  const [region, setRegion] = useState<string>(safeParams.get("region") || "");

  const controlBg = useColorModeValue("white", "gray.700");

  const apply = () => {
  const q = new URLSearchParams((params ?? new URLSearchParams()).toString());
    industry?.value ? q.set("industry", industry.value) : q.delete("industry");
    stage ? q.set("stage", stage) : q.delete("stage");
    region ? q.set("region", region) : q.delete("region");
    router.push(`/partners?${q.toString()}`);
    onClose();
  };

  const clearAll = () => {
    setIndustry(null);
    setStage("");
    setRegion("");
  };

  return (
    <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="sm">
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerHeader>Refine Matches</DrawerHeader>
        <DrawerBody>
          <VStack align="stretch" spacing={4}>
            <ChakraReactSelect<Option, false>
              isClearable
              isSearchable
              options={industryOptions}
              placeholder="Search or select industry"
              value={industry}
              onChange={(opt) => setIndustry(opt as Option | null)}
              chakraStyles={{ control: (p) => ({ ...p, bg: controlBg }) }}
            />
            <Select placeholder="Stage" value={stage} onChange={(e) => setStage(e.target.value)}>
              {stageOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Select>
            <Select placeholder="Region" value={region} onChange={(e) => setRegion(e.target.value)}>
              <option>India</option>
              <option>South Asia</option>
              <option>SEA</option>
              <option>EMEA</option>
              <option>Americas</option>
              <option>Global</option>
            </Select>
            <HStack pt={2}>
              <Button variant="outline" onClick={clearAll}>Clear</Button>
              <Button colorScheme="blue" onClick={apply}>Apply Filters</Button>
            </HStack>
          </VStack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
