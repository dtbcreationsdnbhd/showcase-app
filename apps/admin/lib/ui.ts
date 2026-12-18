export const ink = "#0A0A0A";
export const inkHover = "#262626";
export const muted = "#737373";
export const subtle = "#A3A3A3";
export const faint = "#D4D4D4";
export const line = "#E5E5E5";
export const wash = "#F5F5F5";
export const canvas = "#FAFAFA";

export const cardBorder = `1px solid ${line}`;
export const cardShadow = "0 1px 2px rgba(0, 0, 0, 0.04)";
export const popoverShadow = "0 12px 32px rgba(0, 0, 0, 0.12)";
export const scrim = "rgba(10, 10, 10, 0.72)";

export const cornerRadius = "8px";

export const focusRing = {
  outline: `2px solid ${ink}`,
  outlineOffset: 2,
};

export const iconButtonSx = {
  width: 36,
  height: 36,
  borderRadius: cornerRadius,
  color: ink,
  "&:hover": { bgcolor: wash },
  "&.Mui-focusVisible": focusRing,
};

export const rowActionSx = {
  ...iconButtonSx,
  width: 32,
  height: 32,
};

export const rowDangerActionSx = {
  ...rowActionSx,
  "&:hover": { bgcolor: "#FEF2F2", color: "#DC2626" },
};

export const searchControlSx = {
  height: 40,
  borderRadius: cornerRadius,
  bgcolor: "#fff",
  "& .MuiOutlinedInput-notchedOutline": { borderColor: line },
  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: faint },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: ink,
    borderWidth: 1,
  },
};

export const tableFrameSx = {
  display: "flex",
  minHeight: 0,
  flex: 1,
  flexDirection: "column",
} as const;

export const emptyStateSx = {
  mx: 3,
  mb: 3,
  py: 6,
  textAlign: "center",
  border: `1px dashed ${line}`,
  borderRadius: cornerRadius,
} as const;

export const tableHeaderBarSx = {
  bgcolor: canvas,
  borderTop: cardBorder,
};
