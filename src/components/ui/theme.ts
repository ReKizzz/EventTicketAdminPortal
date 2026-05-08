import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#f5faff" },
          100: { value: "#ebf8ff" },
          500: { value: "#3182ce" },
          700: { value: "#2b6cb0" },
          900: { value: "#1a365d" },
        },
      },
    },
    semanticTokens: {
      colors: {
        pageBg: {
          value: { _light: "#f1f5f9", _dark: "#0f172a" }, // dashboard shell (Figma)
        },
        surfaceBg: {
          value: { _light: "#ffffff", _dark: "#1e293b" }, // drawers / sidebar surface
        },
        layoutShellBg: {
          value: { _light: "#f1f5f9", _dark: "#0f172a" },
        },
        layoutHeaderBg: {
          value: { _light: "#ffffff", _dark: "#1e293b" },
        },
        layoutHeaderBorder: {
          value: { _light: "#e2e8f0", _dark: "#334155" },
        },
        layoutSidebarBg: {
          value: { _light: "#ffffff", _dark: "#1e293b" },
        },
        layoutSidebarBorder: {
          value: { _light: "#e2e8f0", _dark: "#334155" },
        },
        layoutNavHoverBg: {
          value: { _light: "#f8fafc", _dark: "#334155" },
        },
        layoutNavActiveBg: {
          value: { _light: "#eaedff", _dark: "#312e81" },
        },
        layoutNavActiveFg: {
          value: { _light: "#4648d4", _dark: "#a5b4fc" },
        },
        layoutNavFg: {
          value: { _light: "#0f172a", _dark: "#f8fafc" },
        },
        layoutHeaderMutedFg: {
          value: { _light: "#94a3b8", _dark: "#64748b" },
        },
        layoutAvatarAccentBg: {
          value: { _light: "#e53935", _dark: "#e53935" },
        },
        layoutSidebarToggleBg: {
          value: { _light: "#f8f9fb", _dark: "#2d3748" },
        },
        layoutSidebarToggleBorder: {
          value: { _light: "#e2e8f0", _dark: "#475569" },
        },
        layoutSidebarToggleIconFg: {
          value: { _light: "#64748b", _dark: "#94a3b8" },
        },
        eventsSegmentTrackBg: {
          value: { _light: "#EEF2FF", _dark: "#312e81" },
        },
        eventsSegmentIndicatorBg: {
          value: { _light: "#ffffff", _dark: "#1e293b" },
        },
        eventsSegmentActiveLabel: {
          value: { _light: "#3730A3", _dark: "#a5b4fc" },
        },
        eventsSegmentInactiveLabel: {
          value: { _light: "#4B5563", _dark: "#94a3b8" },
        },
        grosscolor: {
          value: { _light: "#006591", _dark: "#10B981" },
        },
        grossBgColor: {
          value: { _light: "#39B8FD1A", _dark: "#10B981" },
        },
        upComingPeakBg: {
          value: { _light: "#4648D4", _dark: "#a5b4fc" },
        },
        upComingPeakActiveCount: {
          value: { _light: "#6063EE", _dark: "#ffffff" },
        },
        fg: {
          value: { _light: "#000000", _dark: "#f7fafc" },
        },
        primary: {
          value: { _light: "#3730A3", _dark: "#63b3ed" },
        },
        secondary: {
          value: { _light: "#F2F3FF", _dark: "#63b3ed" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
