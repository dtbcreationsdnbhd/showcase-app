"use client";

import CollectionsOutlinedIcon from "@mui/icons-material/CollectionsOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import BrandMark from "@/components/BrandMark";
import { cardBorder, cornerRadius, focusRing, ink, muted, wash } from "@/lib/ui";

const links = [
  { href: "/", label: "Inquiries", icon: InboxOutlinedIcon },
  { href: "/projects", label: "Project", icon: CollectionsOutlinedIcon },
  { href: "/contact", label: "Contact", icon: ForumOutlinedIcon },
  { href: "/users", label: "Users", icon: GroupOutlinedIcon },
  { href: "/review", label: "Review", icon: QuizOutlinedIcon },
] as const;

const itemSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
  gap: 1.5,
  width: "100%",
  height: 40,
  px: 1.25,
  borderRadius: cornerRadius,
  fontSize: 14,
  fontWeight: 500,
  whiteSpace: "nowrap",
  overflow: "hidden",
  transition: "background-color 120ms ease, color 120ms ease",
  "&.Mui-focusVisible": focusRing,
};

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Stack
      component="aside"
      sx={{
        width: collapsed ? 68 : 240,
        flexShrink: 0,
        borderRight: cardBorder,
        bgcolor: "background.paper",
        transition: "width 160ms ease",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          height: 64,
          px: collapsed ? 2 : 2.5,
          borderBottom: cardBorder,
          overflow: "hidden",
        }}
      >
        <BrandMark height={20} priority />
        {collapsed ? null : (
          <Box sx={{ minWidth: 0, lineHeight: 1.2 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, whiteSpace: "nowrap" }}>
              Viseconnect
            </Typography>
            <Typography sx={{ fontSize: 12, color: muted, whiteSpace: "nowrap" }}>
              Back Office
            </Typography>
          </Box>
        )}
      </Box>

      <Stack component="nav" aria-label="Back office" spacing={0.5} sx={{ flex: 1, p: 1.5 }}>
        {links.map((link) => {
          const active = pathname === link.href;
          const Icon = link.icon;
          return (
            <Tooltip
              key={link.href}
              title={collapsed ? link.label : ""}
              placement="right"
              arrow
            >
              <ButtonBase
                component={Link}
                href={link.href}
                aria-label={link.label}
                aria-current={active ? "page" : undefined}
                disableRipple
                sx={{
                  ...itemSx,
                  justifyContent: collapsed ? "center" : "flex-start",
                  px: collapsed ? 0 : 1.25,
                  color: active ? "#fff" : muted,
                  bgcolor: active ? ink : "transparent",
                  "&:hover": {
                    bgcolor: active ? ink : wash,
                    color: active ? "#fff" : ink,
                  },
                }}
              >
                <Icon sx={{ fontSize: 20, flexShrink: 0 }} />
                {collapsed ? null : <span>{link.label}</span>}
              </ButtonBase>
            </Tooltip>
          );
        })}
      </Stack>

      <Box sx={{ p: 1.5, borderTop: cardBorder }}>
        <Tooltip title={collapsed ? "Expand sidebar" : ""} placement="right" arrow>
          <ButtonBase
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            disableRipple
            sx={{
              ...itemSx,
              justifyContent: collapsed ? "center" : "flex-start",
              px: collapsed ? 0 : 1.25,
              color: muted,
              "&:hover": { bgcolor: wash, color: ink },
            }}
          >
            {collapsed ? (
              <KeyboardDoubleArrowRightIcon sx={{ fontSize: 20 }} />
            ) : (
              <>
                <KeyboardDoubleArrowLeftIcon sx={{ fontSize: 20 }} />
                <span>Collapse</span>
              </>
            )}
          </ButtonBase>
        </Tooltip>
      </Box>
    </Stack>
  );
}
