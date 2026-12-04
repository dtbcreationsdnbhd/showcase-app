"use client";

import Box from "@mui/material/Box";
import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import ProjectCard from "@/components/landing/ProjectCard";
import ProjectDetailPopup from "@/components/landing/ProjectDetailPopup";
import {
  SHOWCASE_CARD_H,
  SHOWCASE_CARD_W,
  SHOWCASE_COLUMNS,
  figmaPx,
} from "@/lib/landing-layout";
import { viewProjectLabel } from "@/lib/locale";
import { projectTagLine, showsWebsiteCard, type ShowcaseProject } from "@/lib/projects";

const CARD_W = SHOWCASE_CARD_W;
const CARD_H = SHOWCASE_CARD_H;
const CARD_GAP = figmaPx(24);

export default function ProjectShowcaseGallery({
  projects,
  columns: maxColumns = SHOWCASE_COLUMNS,
}: {
  projects: readonly ShowcaseProject[];
  columns?: number;
}) {
  const pathname = usePathname();
  const cursorLabel = viewProjectLabel(
    pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en",
  );
  const listed = projects.filter(showsWebsiteCard);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const close = useCallback(() => setSelectedId(null), []);
  const selected = listed.find((project) => project.id === selectedId) ?? null;
  const columns = Math.min(maxColumns, listed.length);
  const rows = Math.ceil(listed.length / maxColumns);
  const rowWidth = CARD_W * columns + CARD_GAP * Math.max(columns - 1, 0);
  const gridHeight = rows * CARD_H + CARD_GAP * Math.max(rows - 1, 0);

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "flex-start",
          alignItems: "flex-start",
          alignContent: "flex-start",
          p: 0,
          gap: `${CARD_GAP}px`,
          width: rowWidth,
          height: gridHeight,
          flexShrink: 0,
        }}
      >
        {listed.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.name}
            description={projectTagLine(project.features.map((feature) => feature.label))}
            imageSrc={project.mainImageUrl}
            cursorLabel={cursorLabel}
            onOpen={() => setSelectedId(project.id)}
          />
        ))}
      </Box>
      {selected ? (
        <ProjectDetailPopup project={selected} onClose={close} />
      ) : null}
    </>
  );
}
