import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import ContentFrame from "@/components/office/ContentFrame";
import CreateUserButton from "@/components/office/CreateUserButton";
import UsersTable from "@/components/office/UsersTable";
import { listAccounts } from "@/lib/accounts";

export default async function UsersPage() {
  const result = await listAccounts();

  return (
    <ContentFrame
      flush
      header={
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: "-0.01em" }}>
            Users
          </Typography>
          <CreateUserButton />
        </Box>
      }
    >
      {result.ok ? (
        <UsersTable rows={result.rows} emptyLabel="No accounts yet." />
      ) : (
        <Typography variant="body2" color="error" role="alert" sx={{ px: 4, py: 3 }}>
          {result.message}
        </Typography>
      )}
    </ContentFrame>
  );
}
