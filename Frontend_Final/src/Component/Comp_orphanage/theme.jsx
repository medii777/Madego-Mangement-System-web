import React from 'react';
import { createContext, useState, useMemo } from "react";
import { createTheme } from "@mui/material/styles";

// color design tokens export
export const tokens = (mode) => ({
  ...(mode === "dark"
    ? {
        grey: {
          100: "#e0e0e0",
          200: "#c2c2c2",
          300: "#a3a3a3",
          400: "#858585",
          500: "#666666",
          600: "#525252",
          700: "#3d3d3d",
          800: "#292929",
          900: "#141414",
        },
        primary: {
          100: "#d0d1d5",
          200: "#a1a4ab",
          300: "#727681",
          400: "#1F2A40",
          500: "#141b2d",
          600: "#101624",
          700: "#0c101b",
          800: "#080b12",
          900: "#ffffff",
        },
        brightBlueAccent: {
          100: "#192d5c",  // Deep navy blue
          200: "#2e4b89",  // Dark blue
          300: "#4369b6",  // Medium blue with a hint of violet
          400: "#5887e3",  // Royal blue
          500: "#6429F8",  // Base bright blue
          600: "#83bff0",  // Light blue with a slight violet tint
          700: "#a2d4f8",  // Light sky blue
          800: "#d1eefa",  // Very light blue
          900: "#edf6fc",  // Almost white with a faint blue hue
        },
        violetAccent: {
          100: "#0b171a",  // Dark smoky violet
          200: "#243e49",  // Medium violet
          300: "#426577",  // Violet with a hint of blue
          400: "#6f8c9f",  // Lavender violet
          500: "#9cacc4",  // Light lavender violet
          600: "#c2d3dc",  // Pale violet
          700: "#e8eaf0",  // Very light violet, almost white
          800: "#f3f4f6",  // Even lighter violet, almost white
          900: "#fcfdfd",  // Almost indistinguishable from white
        },
        greenAccent: {
          100: "#0f2922",
          200: "#1e5245",
          300: "#2e7c67",
          400: "#3da58a",
          500: "#4cceac",
          600: "#70d8bd",
          700: "#94e2cd",
          800: "#b7ebde",
          900: "#dbf5ee",
        },
        redAccent: {
          100: "#f8dcdb",
          200: "#f1b9b7",
          300: "#e99592",
          400: "#e2726e",
          500: "#db4f4a",
          600: "#af3f3b",
          700: "#832f2c",
          800: "#58201e",
          900: "#2c100f",
        },
        blueAccent: {
          100: "#e1e2fe",
          200: "#c3c6fd",
          300: "#a4a9fc",
          400: "#868dfb",
          500: "#6870fa",
          600: "#535ac8",
          700: "#3e4396",
          800: "#2a2d64",
          900: "#151632",
        },
      }
    : {
        grey: {
          100: "#141414",
          200: "#292929",
          300: "#3d3d3d",
          400: "#525252",
          500: "#666666",
          600: "#858585",
          700: "#a3a3a3",
          800: "#c2c2c2",
          900: "#e0e0e0",
        },
        primary: {
          100: "#040509",
          200: "#080b12",
          300: "#eafffaf1",
          400: "#f2f0f0", // manually changed
          500: "#141b2d",
          600: "#545187",
          700: "#178187",
          800: "#ffffff",
          900: "#226887",
        },
        violetAccent: {
          100: "#0b171a",  // Dark smoky violet
          200: "#243e49",  // Medium violet
          300: "#426577",  // Violet with a hint of blue
          400: "#6f8c9f",  // Lavender violet
          500: "#9cacc4",  // Light lavender violet
          600: "#c2d3dc",  // Pale violet
          700: "#e8eaf0",  // Very light violet, almost white
          800: "#f3f4f6",  // Even lighter violet, almost white
          900: "#fcfdfd",  // Almost indistinguishable from white
        },
        brightBlueAccent: {
          100: "#553D97",  // Deep navy blue
          200: '#4867AF',  // Dark blue
          300: "#f47560",  // Medium blue with a hint of violet
          400: "#5887e3",  // Royal blue
          500: "#6429F8",  // Base bright blue
          600: "#83bff0",  // Light blue with a slight violet tint
          700: "#a2d4f8",  // Light sky blue
          800: "#d1eefa",  // Very light blue
          900: "#edf6fc",  // Almost white with a faint blue hue
        },
        redAccent: {
          100: "#2c100f",
          200: "#58201e",
          300: "#832f2c",
          400: "#af3f3b",
          500: "#db4f4a",
          600: "#e2726e",
          700: "#e99592",
          800: "#f1b9b7",
          900: "#f8dcdb",
        },
        blueAccent: {
          100: "#151632",
          200: "#2a2d64",
          300: "#3e4396",
          400: "#535ac8",
          500: "#6870fa",
          600: "#868dfb",
          700: "#a4a9fc",
          800: "#c3c6fd",
          900: "#e1e2fe",
        },
        greenAccent: {
          100: "#0f2922",
          200: "#1e5245",
          300: "#2e7c67",
          400: "#3da58a",
          500: "#4cceac",
          600: "#70d8bd",
          700: "#94e2cd",
          800: "#b7ebde",
          900: "#dbf5ee",
        },
      }),
});

// mui theme settings
export const themeSettings = (mode) => {
  const colors = tokens(mode);
  return {
    palette: {
      mode: mode,
      ...(mode === "dark"
        ? {
            // palette values for dark mode
            primary: {
              main: colors.primary[900],
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: colors.primary[500],
            },
          }
        : {
            // palette values for light mode
            primary: {
              main: colors.primary[100],
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "#ffffff",
            },
          }),
    },
    typography: {
      fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
      fontSize: 12,
      h1: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 40,
      },
      h2: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 32,
      },
      h3: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 24,
      },
      h4: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 20,
      },
      h5: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 16,
      },
      h6: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 14,
      },
    },
  };
};

// context for color mode
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const [mode, setMode] = useState("dark");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prev) => (prev === "light" ? "dark" : "light")),
    }),
    []
  );

  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);
  return [theme, colorMode];
};
