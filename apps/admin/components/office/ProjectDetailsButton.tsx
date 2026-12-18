"use client";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import IconButton from "@mui/material/IconButton";
import Link from "next/link";

import { rowActionSx } from "@/lib/ui";

export default function ProjectDetailsButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  return (
    <IconButton
      component={Link}
      href={`/projects/${id}`}
      aria-label={`View details for ${name}`}
      sx={rowActionSx}
    >
      <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />
    </IconButton>
  );
}
