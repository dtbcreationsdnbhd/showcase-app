export const USER_PAGE_SIZES = [10, 20, 50] as const;

export const USER_PAGE_SIZE = USER_PAGE_SIZES[0];

export function userPageHref(
  page: number,
  query: string,
  pageSize: number = USER_PAGE_SIZE,
) {
  const params = new URLSearchParams();
  const trimmed = query.trim();
  if (trimmed) params.set("q", trimmed);
  if (page > 1) params.set("page", String(page));
  if (isUserPageSize(pageSize) && pageSize !== USER_PAGE_SIZE) {
    params.set("size", String(pageSize));
  }
  const search = params.toString();
  return search ? `/users?${search}` : "/users";
}

export function isUserPageSize(
  value: number,
): value is (typeof USER_PAGE_SIZES)[number] {
  return USER_PAGE_SIZES.some((item) => item === value);
}
