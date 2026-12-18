import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import type { ReactNode } from "react";

import ContentFrame from "@/components/office/ContentFrame";
import DetailMediaRail from "@/components/office/DetailMediaRail";
import EditProjectButton from "@/components/office/EditProjectButton";
import ProjectPreview from "@/components/office/ProjectPreview";
import FeatureMark from "@/components/office/FeatureMark";
import MenuMark from "@/components/office/MenuMark";
import { isMenuIcon, MENU_ICON_LABELS } from "@/lib/menu-icons";
import { projectCategoryLabel } from "@/lib/project-categories";
import { isVideoUrl } from "@/lib/project-media";
import { FEATURE_ICON_LABELS } from "@/lib/project-sheet";
import { formatProjectDate, getProject, type ShowcaseProject } from "@/lib/projects";
import {
  canvas,
  cardBorder,
  cornerRadius,
  ink,
  muted,
  scrim,
  wash,
} from "@/lib/ui";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getProject(id);
  const project = result.ok ? result.project : null;

  return (
    <ContentFrame
      header={
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
            <Link
              href="/projects"
              aria-label="Back to projects"
              style={{ color: "inherit", textDecoration: "none", flexShrink: 0 }}
            >
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 36,
                  height: 36,
                  borderRadius: cornerRadius,
                  border: cardBorder,
                  color: ink,
                  "&:hover": { bgcolor: wash },
                }}
              >
                <ArrowBackIcon sx={{ fontSize: 20 }} />
              </Box>
            </Link>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h5" noWrap>
                {project?.name ?? "Project"}
              </Typography>
            </Box>
          </Box>
          {project ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexShrink: 0 }}>
              <Box sx={{ textAlign: "right" }}>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                  Created {formatProjectDate(project.createdAt)}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }}>
                  Updated {formatProjectDate(project.updatedAt)}
                </Typography>
              </Box>
              <EditProjectButton project={project} />
            </Box>
          ) : null}
        </Box>
      }
    >
      {project ? (
        <ProjectSheet project={project} />
      ) : (
        <Typography variant="body2" color="error" role="alert">
          {result.ok ? "" : result.message}
        </Typography>
      )}
    </ContentFrame>
  );
}

function ProjectSheet({ project }: { project: ShowcaseProject }) {
  const details = project.detailImageUrls.map((url, index) => ({
    url,
    label: String(index + 1),
  }));

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Section title="Navbar" hint="Where this project sits in the navbar menu.">
        <EqualRow columns={3}>
          <InfoCell label="Category">
            <Body>{project.category ? projectCategoryLabel(project.category) : "No category"}</Body>
          </InfoCell>
          <InfoCell label="Menu icon">
            {isMenuIcon(project.menuIcon) ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <MenuMark name={project.menuIcon} />
                <Typography sx={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>
                  {MENU_ICON_LABELS[project.menuIcon]}
                </Typography>
              </Box>
            ) : (
              <Muted>No menu icon</Muted>
            )}
          </InfoCell>
          <InfoCell label="Menu description">
            {project.menuDesc ? <Body>{project.menuDesc}</Body> : <Muted>No menu description</Muted>}
            <ZhLine>{project.menuDescZh}</ZhLine>
          </InfoCell>
        </EqualRow>
      </Section>

      <Section title="Product name" hint="The title and the line under it in the popup.">
        <EqualRow columns={2}>
          <InfoCell label="Project name">
            <Body>{project.name}</Body>
            <ZhLine>{project.nameZh}</ZhLine>
          </InfoCell>
          <InfoCell label="Subtitle">
            {project.subtitle ? <Body>{project.subtitle}</Body> : <Muted>No subtitle</Muted>}
            <ZhLine>{project.subtitleZh}</ZhLine>
          </InfoCell>
        </EqualRow>
      </Section>

      <Section title="Key features" hint="Up to 6. Chinese name is optional.">
        {project.features.length === 0 ? (
          <Muted>No key features yet</Muted>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 1.25,
            }}
          >
            {project.features.map((feature, index) => (
              <Box
                key={`${feature.icon}-${index}`}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.25,
                  minWidth: 0,
                  px: 1.25,
                  py: 1,
                  borderRadius: cornerRadius,
                  border: cardBorder,
                  bgcolor: "#fff",
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    borderRadius: cornerRadius,
                    bgcolor: wash,
                  }}
                >
                  <FeatureMark name={feature.icon} color={ink} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>
                    {feature.label}
                    {feature.labelZh ? (
                      <Box component="span" sx={{ display: "block", fontWeight: 500, color: "text.secondary" }}>
                        {feature.labelZh}
                      </Box>
                    ) : null}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {FEATURE_ICON_LABELS[feature.icon]}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Section>

      <Section title="Why you need it" hint="The two text blocks in the middle of the popup.">
        <EqualRow columns={2}>
          <InfoCell label="Why you need it">
            <Body>{project.whyIt}</Body>
            <ZhLine>{project.whyItZh}</ZhLine>
          </InfoCell>
          <InfoCell label="How we help">
            <Body>{project.howWeHelp}</Body>
            <ZhLine>{project.howWeHelpZh}</ZhLine>
          </InfoCell>
        </EqualRow>
      </Section>

      <Section title="Visit site" hint="Optional. Each row is a button under Visit Site. Chinese label is optional.">
        {project.siteLinks.length === 0 ? (
          <Muted>No visit site links</Muted>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {project.siteLinks.map((link, index) => (
              <InfoCell key={`${link.url}-${index}`} label={link.label}>
                <Body>{link.url}</Body>
                <ZhLine>{link.labelZh ?? ""}</ZhLine>
              </InfoCell>
            ))}
          </Box>
        )}
      </Section>

      <Section title="Button" hint="The gold button. Leave the link empty and it opens Telegram.">
        <EqualRow columns={3}>
          <InfoCell label="Button text">
            <Body>{project.ctaText}</Body>
            <ZhLine>{project.ctaTextZh}</ZhLine>
          </InfoCell>
          <InfoCell label="Button link">
            {project.buttonUrl ? <Body>{project.buttonUrl}</Body> : <Muted>Opens Telegram</Muted>}
          </InfoCell>
          <InfoCell label="Line under the button">
            <Body>{project.footerText}</Body>
            <ZhLine>{project.footerTextZh}</ZhLine>
          </InfoCell>
        </EqualRow>
      </Section>

      <Section title="Media" hint="The website card, the main image, and the gallery under it.">
        <InfoCell label="Website card">
          <Body>{project.showCard ? "Shown" : "Hidden"}</Body>
        </InfoCell>
        <EqualRow columns={2}>
          <InfoCell label="Main">
            {project.mainImageUrl ? (
              <PhotoCard url={project.mainImageUrl} label="Main" />
            ) : (
              <Muted>No main photo yet</Muted>
            )}
          </InfoCell>
          <InfoCell label="Detail">
            {details.length === 0 ? <Muted>No detail photos yet</Muted> : <DetailMediaRail items={details} />}
          </InfoCell>
        </EqualRow>
      </Section>

      <ProjectPreview id={project.id} name={project.name} />
    </Box>
  );
}

function PhotoCard({ url, label }: { url: string; label: string }) {
  const frame = {
    maxWidth: 420,
    maxHeight: 560,
    width: "auto",
    height: "auto",
    borderRadius: cornerRadius,
    bgcolor: ink,
    display: "block",
  };

  return (
    <Box sx={{ position: "relative", width: "fit-content", maxWidth: 420, flexShrink: 0 }}>
      {isVideoUrl(url) ? (
        <Box component="video" src={url} controls sx={frame} />
      ) : (
        <Box component="img" src={url} alt="" sx={frame} />
      )}
      <Box
        sx={{
          position: "absolute",
          top: 8,
          left: 8,
          px: 0.75,
          height: 22,
          display: "inline-flex",
          alignItems: "center",
          borderRadius: "999px",
          bgcolor: scrim,
          color: "#fff",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </Box>
    </Box>
  );
}

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        p: 2.5,
        border: cardBorder,
        borderRadius: cornerRadius,
        bgcolor: canvas,
      }}
    >
      <Box>
        <Typography sx={{ fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}>{title}</Typography>
        {hint ? (
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }}>
            {hint}
          </Typography>
        ) : null}
      </Box>
      {children}
    </Box>
  );
}

function EqualRow({ columns, children }: { columns: 2 | 3; children: ReactNode }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: `repeat(${columns}, minmax(0, 1fr))` },
        gap: 1.25,
        alignItems: "stretch",
      }}
    >
      {children}
    </Box>
  );
}

function InfoCell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box
      sx={{
        minWidth: 0,
        px: 1.5,
        py: 1.25,
        borderRadius: cornerRadius,
        border: cardBorder,
        bgcolor: "#fff",
      }}
    >
      <Typography
        sx={{
          mb: 0.75,
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: muted,
        }}
      >
        {label}
      </Typography>
      {children}
    </Box>
  );
}

function ZhLine({ children }: { children: string }) {
  if (!children) return null;
  return (
    <Typography sx={{ mt: 0.75, fontSize: 13, lineHeight: 1.6, color: "text.secondary", whiteSpace: "pre-wrap" }}>
      {children}
    </Typography>
  );
}

function Body({ children }: { children: string }) {
  if (!children) return <Muted>—</Muted>;
  return (
    <Typography sx={{ fontSize: 14, lineHeight: 1.65, whiteSpace: "pre-wrap" }}>
      {children}
    </Typography>
  );
}

function Muted({ children }: { children: string }) {
  return (
    <Typography variant="body2" color="text.secondary">
      {children}
    </Typography>
  );
}

