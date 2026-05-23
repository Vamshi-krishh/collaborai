// src/app/providers.tsx
"use client";

import { ChakraProvider, type ChakraProviderProps } from "@chakra-ui/react";
import type { ReactNode } from "react";


interface ProvidersProps extends Omit<ChakraProviderProps, "children"> {
  children: ReactNode;
}

export default function Providers({ children, ...props }: ProvidersProps) {
  return <ChakraProvider {...props}>{children}</ChakraProvider>;
}
