"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import type { ReactNode } from "react";

import {
  canvas,
  cardBorder,
  cornerRadius,
  faint,
  ink,
  inkHover,
  line,
  muted,
  popoverShadow,
  wash,
} from "@/lib/ui";

const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: ink,
      dark: inkHover,
      light: "#404040",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: muted,
      contrastText: "#FFFFFF",
    },
    error: {
      main: "#DC2626",
    },
    success: {
      main: "#16A34A",
    },
    background: {
      default: canvas,
      paper: "#FFFFFF",
    },
    text: {
      primary: ink,
      secondary: muted,
    },
    divider: line,
    action: {
      hover: wash,
      selected: wash,
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily:
      'var(--font-geist), "PingFang SC", "Microsoft YaHei", system-ui, -apple-system, "Segoe UI", sans-serif',
    fontSize: 14,
    h5: {
      fontSize: "1.375rem",
      fontWeight: 600,
      letterSpacing: "-0.02em",
    },
    h6: {
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: cornerRadius,
          fontWeight: 500,
          "&.Mui-focusVisible": {
            outline: `2px solid ${ink}`,
            outlineOffset: 2,
          },
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            "&:hover": {
              backgroundColor: inkHover,
            },
          },
        },
        {
          props: { variant: "outlined", color: "primary" },
          style: {
            borderColor: line,
            color: ink,
            "&:hover": {
              borderColor: faint,
              backgroundColor: wash,
            },
          },
        },
        {
          props: { variant: "text", color: "primary" },
          style: {
            color: ink,
            "&:hover": {
              backgroundColor: wash,
            },
          },
        },
      ],
    },
    MuiIconButton: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: cornerRadius,
          backgroundColor: "#FFFFFF",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: line,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: faint,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: ink,
            borderWidth: 1,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          "&.Mui-focused": {
            color: ink,
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: 14,
          borderRadius: 6,
          margin: "0 4px",
          "&.Mui-selected": {
            backgroundColor: wash,
            color: ink,
            fontWeight: 500,
          },
          "&.Mui-selected:hover": {
            backgroundColor: wash,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: cornerRadius,
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          border: cardBorder,
          boxShadow: popoverShadow,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          border: cardBorder,
          boxShadow: popoverShadow,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: cornerRadius,
          border: cardBorder,
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.16)",
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          "&:not(.MuiBackdrop-invisible)": {
            backgroundColor: "rgba(10, 10, 10, 0.4)",
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottomColor: line,
          fontSize: 14,
          paddingTop: 14,
          paddingBottom: 14,
          "&:first-of-type": {
            paddingLeft: 24,
          },
          "&:last-of-type": {
            paddingRight: 24,
          },
        },
        head: {
          color: muted,
          fontSize: 12,
          fontWeight: 500,
          letterSpacing: "0.02em",
          textTransform: "uppercase",
          paddingTop: 10,
          paddingBottom: 10,
        },
      },
    },
    MuiTableBody: {
      styleOverrides: {
        root: {
          "& .MuiTableRow-root": {
            transition: "background-color 120ms ease",
          },
          "& .MuiTableRow-root:hover": {
            backgroundColor: canvas,
          },
        },
      },
    },
    MuiTablePagination: {
      styleOverrides: {
        root: {
          borderTop: cardBorder,
          color: muted,
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          height: 2,
          backgroundColor: ink,
        },
      },
    },
    MuiTab: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 500,
          color: muted,
          "&.Mui-selected": {
            color: ink,
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          "&.Mui-checked + .MuiSwitch-track": {
            backgroundColor: ink,
            opacity: 1,
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: ink,
          fontSize: 12,
          fontWeight: 500,
          borderRadius: 6,
          padding: "6px 10px",
        },
        arrow: {
          color: ink,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 500,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: cornerRadius,
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: canvas,
          color: ink,
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        },
      },
    },
  },
});

export default function ThemeRegistry({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
