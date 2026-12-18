import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import DeleteUserButton from "@/components/office/DeleteUserButton";
import type { AccountRow } from "@/lib/accounts";
import { formatProjectDate } from "@/lib/projects";
import {
  cardBorder,
  emptyStateSx,
  ink,
  muted,
  tableFrameSx,
  tableHeaderBarSx,
  wash,
} from "@/lib/ui";

const columns = ["Account", "Role", "Created At", "Action"] as const;

const tableSx = {
  width: "100%",
  tableLayout: "fixed" as const,
};

const scrollGutterSx = {
  overflowY: "auto" as const,
  scrollbarGutter: "stable" as const,
};

export default function UsersTable({
  rows,
  emptyLabel,
}: {
  rows: AccountRow[];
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
        <Table aria-label="Users" sx={tableSx}>
          <Cols />
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell sx={{ fontWeight: 500 }}>{row.login}</TableCell>
                <TableCell>
                  <Box
                    component="span"
                    sx={{
                      display: "inline-block",
                      px: 1,
                      borderRadius: "999px",
                      border: cardBorder,
                      bgcolor: row.role === "Admin" ? ink : wash,
                      color: row.role === "Admin" ? "#fff" : ink,
                      borderColor: row.role === "Admin" ? ink : undefined,
                      fontSize: 12,
                      fontWeight: 500,
                      lineHeight: "22px",
                    }}
                  >
                    {row.role}
                  </Box>
                </TableCell>
                <TableCell sx={{ color: muted }}>
                  {row.createdAt ? formatProjectDate(row.createdAt) : "—"}
                </TableCell>
                <TableCell>
                  <DeleteUserButton id={row.id} login={row.login} />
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
      <col style={{ width: "40%" }} />
      <col style={{ width: "18%" }} />
      <col style={{ width: "27%" }} />
      <col style={{ width: "15%" }} />
    </colgroup>
  );
}
