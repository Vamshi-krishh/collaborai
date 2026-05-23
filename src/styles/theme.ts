import { extendTheme, ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
	initialColorMode: "light",
	useSystemColorMode: true,
};

const styles = {
	global: {
		body: {
			bg: "linear-gradient(135deg, #E3F2FD 0%, #C5E4F3 100%)",
			color: "gray.800",
			minHeight: "100vh",
			backgroundAttachment: "fixed",
			backgroundRepeat: "no-repeat",
			backgroundSize: "cover",
		},
	},
};

const theme = extendTheme({
	config,
	styles,
});

export default theme;
