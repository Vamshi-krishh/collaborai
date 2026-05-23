"use client";
import {
    Box,
    Button,
    HStack,
    Input,
    InputGroup,
    InputLeftElement,
    InputRightElement,
    List,
    ListItem,
    Popover,
    PopoverContent,
    PopoverTrigger,
    Portal,
    Spinner,
    Text,
    useColorModeValue,
} from "@chakra-ui/react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type Suggestion = {
  id: string;
  name: string;
  tag?: string;
};

export default function PartnerSearch({
  onRefine,
  defaultQuery = "",
}: {
  onRefine: () => void;
  defaultQuery?: string;
}) {
  const [q, setQ] = useState(defaultQuery);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [active, setActive] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const panelBg = useColorModeValue("white", "gray.800");
  const panelBorder = useColorModeValue("gray.200", "gray.700");
  const activeBg = useColorModeValue("blue.50", "gray.700");

  useEffect(() => {
    let t: any;
    if (q.trim().length === 0) {
      setSuggestions([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    t = setTimeout(async () => {
      try {
        const resp = await fetch(`/api/partners/suggest?q=${encodeURIComponent(q)}`);
        const data = (await resp.json()) as Suggestion[];
        setSuggestions(data.slice(0, 8));
      } catch {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 220);
    return () => clearTimeout(t);
  }, [q]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (!open) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, Math.max(0, suggestions.length - 1)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const sel = suggestions[active];
        if (sel) router.push(`/partners?query=${encodeURIComponent(sel.name)}`);
        else router.push(`/partners?query=${encodeURIComponent(q)}`);
        setOpen(false);
      } else if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    },
    [open, suggestions, active, q, router]
  );

  const highlight = (text: string, query: string) => {
    const i = text.toLowerCase().indexOf(query.toLowerCase());
    if (i < 0) return <Text>{text}</Text>;
    return (
      <Text>
        {text.slice(0, i)}
        <Text as="span" fontWeight="semibold">
          {text.slice(i, i + query.length)}
        </Text>
        {text.slice(i + query.length)}
      </Text>
    );
  };

  const submitSearch = () => {
    if (!q.trim()) return;
    router.push(`/partners?query=${encodeURIComponent(q)}`);
    setOpen(false);
  };

  return (
    <Popover isOpen={open} autoFocus={false} placement="bottom-start" onClose={() => setOpen(false)}>
      <PopoverTrigger>
        <Box w="full">
          <InputGroup>
            <InputLeftElement>
              <Search size={16} />
            </InputLeftElement>
            <Input
              ref={inputRef}
              bg="white"
              placeholder="Search companies, industries, services…"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={onKeyDown}
            />
            <InputRightElement width="auto" pr={2}>
              {loading ? (
                <Spinner size="sm" mr={2} />
              ) : null}
              <Button size="sm" variant="outline" onClick={onRefine}>
                filter
              </Button>
            </InputRightElement>
          </InputGroup>
        </Box>
      </PopoverTrigger>
      <Portal>
        <PopoverContent
          w="full"
          maxW="unset"
          bg={panelBg}
          borderColor={panelBorder}
          _focus={{ boxShadow: "lg" }}
        >
          <Box p={2}>
            {q.trim().length === 0 ? (
              <Text color="gray.500" px={2} py={2}>
                Start typing to see suggestions…
              </Text>
            ) : loading ? (
              <HStack px={2} py={2}>
                <Spinner size="sm" />
                <Text color="gray.600">Searching…</Text>
              </HStack>
            ) : suggestions.length === 0 ? (
              <Text color="gray.500" px={2} py={2}>
                No suggestions. Press Enter to search all.
              </Text>
            ) : (
              <List>
                {suggestions.map((s, idx) => (
                  <ListItem
                    key={s.id}
                    px={3}
                    py={2}
                    cursor="pointer"
                    bg={idx === active ? activeBg : "transparent"}
                    onMouseEnter={() => setActive(idx)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      router.push(`/partners?query=${encodeURIComponent(s.name)}`);
                      setOpen(false);
                    }}
                  >
                    <HStack justify="space-between">
                      {highlight(s.name, q)}
                      {s.tag ? (
                        <Box as="span" fontSize="xs" color="gray.500">
                          {s.tag}
                        </Box>
                      ) : null}
                    </HStack>
                  </ListItem>
                ))}
              </List>
            )}
          </Box>
        </PopoverContent>
      </Portal>
    </Popover>
  );
}
