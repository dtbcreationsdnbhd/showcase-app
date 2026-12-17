import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import DeleteProjectButton from "@/components/office/DeleteProjectButton";
import ProjectDetailsButton from "@/components/office/ProjectDetailsButton";
import { projectCategoryLabel } from "@/lib/project-categories";
import { formatProjectDate, type ShowcaseProject } from "@/lib/projects";
import {
  cardBorder,
  emptyStateSx,
  ink,
  muted,
  tableFrameSx,
  tableHeaderBarSx,
  wash,
} from "@/lib/ui";

const columns = ["Name", "Category", "Show card", "Created At", "Updated At", "Action"] as const;

const tableSx = {
  width: "100%",
  tableLayout: "fixed",
};

const scrollGutterSx = {
  overflowY: "auto",
  scrollbarGutter: "stable",
};

export default function ProjectsTable({
  rows,
  emptyLabel,
}: {
  rows: ShowcaseProject[];
  emptyLabel: string;
}) {
  if (rows.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary" sx={emptyStateSx}>
        {emptyLabel}
      </Typography>
    );
  }

  return (
    <Box sx={tableFrameSx}>
      <Box sx={{ ...scrollGutterSx, ...tableHeaderBarSx }}>
        <Table aria-hidden sx={tableSx}>
          <Cols />
          <TableHead>
            <TableRow>
              {columns.map((label) => (
                <TableCell key={label}>
                  {label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
        </Table>
      </Box>
      <Box sx={{ minHeight: 0, flex: 1, ...scrollGutterSx }}>
        <Table aria-label="Projects" sx={tableSx}>
          <Cols />
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell sx={{ fontWeight: 500 }}>{row.name}</TableCell>
                <TableCell sx={{ color: muted }}>
                  {row.category ? projectCategoryLabel(row.category) : "—"}
                </TableCell>
                <TableCell>
                  <Box
                    component="span"
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      px: 1,
                      borderRadius: "999px",
                      border: cardBorder,
                      bgcolor: row.showCard ? wash : "#fff",
                      color: row.showCard ? ink : muted,
                      fontSize: 12,
                      fontWeight: 500,
                      lineHeight: "22px",
                    }}
                  >
                    <Box
                      component="span"
                      aria-hidden
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: row.showCard ? ink : "transparent",
                        border: row.showCard ? "none" : `1px solid ${muted}`,
                      }}
                    />
                    {row.showCard ? "true" : "false"}
                  </Box>
                </TableCell>
                <TableCell sx={{ color: muted }}>{formatProjectDate(row.createdAt)}</TableCell>
                <TableCell sx={{ color: muted }}>{formatProjectDate(row.updatedAt)}</TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <ProjectDetailsButton id={row.id} name={row.name} />
                    <DeleteProjectButton id={row.id} name={row.name} />
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
}

function Cols() {
  return (
    <colgroup>
      <col style={{ width: "22%" }} />
      <col style={{ width: "16%" }} />
      <col style={{ width: "14%" }} />
      <col style={{ width: "19%" }} />
      <col style={{ width: "19%" }} />
      <col style={{ width: "10%" }} />
    </colgroup>
  );
}
