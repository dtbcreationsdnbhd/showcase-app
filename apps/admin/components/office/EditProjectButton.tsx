"use client";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import IconButton from "@mui/material/IconButton";
import { useState } from "react";

import ProjectFormDialog from "@/components/office/ProjectFormDialog";
import type { ShowcaseProject } from "@/lib/projects";
import { rowActionSx } from "@/lib/ui";

export default function EditProjectButton({ project }: { project: ShowcaseProject }) {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(0);

  return (
    <>
      <IconButton
        aria-label={`Edit ${project.name}`}
        onClick={() => {
          setSession((value) => value + 1);
          setOpen(true);
        }}
        sx={rowActionSx}
      >
        <EditOutlinedIcon sx={{ fontSize: 18 }} />
      </IconButton>
      <ProjectFormDialog
        open={open}
        session={session}
        mode="edit"
        project={project}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
