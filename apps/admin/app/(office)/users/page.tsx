import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { redirect } from "next/navigation";

import ContentFrame from "@/components/office/ContentFrame";
import CreateUserButton from "@/components/office/CreateUserButton";
import {
  InquiryPendingProvider,
  InquiryTablePending,
} from "@/components/office/InquiryPending";
import UserPagination from "@/components/office/UserPagination";
import UserSearch from "@/components/office/UserSearch";
import UsersTable from "@/components/office/UsersTable";
import { listAccounts, pageAccounts } from "@/lib/accounts";
import { USER_PAGE_SIZE, isUserPageSize, userPageHref } from "@/lib/user-filters";

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    page?: string;
    size?: string;
  }>;
}) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const requestedPage = pageFromParam(params.page);
  const pageSize = pageSizeFromParam(params.size);
  const result = await listAccounts();
  const paged = result.ok
    ? pageAccounts(result.rows, { query, page: requestedPage, pageSize })
    : null;

  if (paged && paged.page !== requestedPage) {
    redirect(userPageHref(paged.page, query, paged.pageSize));
  }

  return (
    <InquiryPendingProvider>
      <ContentFrame
        flush
        header={
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Typography variant="h5">Users</Typography>
              <CreateUserButton />
            </Box>
            <UserSearch query={query} pageSize={pageSize} />
          </Box>
        }
        footer={
          paged ? (
            <UserPagination
              page={paged.page}
              pageSize={paged.pageSize}
              total={paged.total}
              query={query}
            />
          ) : null
        }
      >
        <InquiryTablePending label="Loading accounts">
          {result.ok && paged ? (
            <UsersTable
              rows={paged.rows}
              emptyLabel={query ? "No matching accounts." : "No accounts yet."}
            />
          ) : (
            <Typography variant="body2" color="error" role="alert" sx={{ px: 3, py: 3 }}>
              {result.ok ? "" : result.message}
            </Typography>
          )}
        </InquiryTablePending>
      </ContentFrame>
    </InquiryPendingProvider>
  );
}

function pageFromParam(value: string | undefined) {
  const page = Number(value);
  if (!Number.isInteger(page) || page < 1) return 1;
  return page;
}

function pageSizeFromParam(value: string | undefined) {
  const size = Number(value);
  if (isUserPageSize(size)) return size;
  return USER_PAGE_SIZE;
}
