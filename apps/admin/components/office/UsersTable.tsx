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

const columns = ["Account", "Role", "Created At", "Action"] as const;

const tableSx = {
  width: "100%",
  tableLayout: "fixed" as const,
};

const headerCellSx = {
  fontWeight: 700,
  color: "#171717",
  borderBottomColor: "#E4E0EE",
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
      <Typography variant="body2" color="text.secondary" sx={{ px: 4, py: 3 }}>
        {emptyLabel}
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: 0,
        flex: 1,
        flexDirection: "column",
        pl: 4,
        pr: 1,
        pt: 3,
      }}
    >
      <Box sx={scrollGutterSx}>
        <Table aria-hidden sx={tableSx}>
          <Cols />
          <TableHead>
            <TableRow>
              {columns.map((label) => (
                <TableCell key={label} sx={headerCellSx}>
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
                <TableCell>{row.login}</TableCell>
                <TableCell>{row.role}</TableCell>
                <TableCell>{row.createdAt ? formatProjectDate(row.createdAt) : "—"}</TableCell>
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
