"use client";

import TablePagination from "@mui/material/TablePagination";

import { useInquiryPending } from "@/components/office/InquiryPending";
import { USER_PAGE_SIZES, userPageHref } from "@/lib/user-filters";

export default function UserPagination({
  page,
  pageSize,
  total,
  query,
}: {
  page: number;
  pageSize: number;
  total: number;
  query: string;
}) {
  const { pending, push } = useInquiryPending();

  if (total === 0) return null;

  return (
    <TablePagination
      component="div"
      count={total}
      page={page - 1}
      onPageChange={(_, nextPage) => {
        if (pending) return;
        push(userPageHref(nextPage + 1, query, pageSize));
      }}
      rowsPerPage={pageSize}
      onRowsPerPageChange={(event) => {
        if (pending) return;
        push(userPageHref(1, query, Number(event.target.value)));
      }}
      rowsPerPageOptions={[...USER_PAGE_SIZES]}
      sx={{ px: 2 }}
    />
  );
}
