export function paginate(arr, page, pageSize) {
  const total = arr.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: arr.slice(start, start + pageSize),
    page: safePage,
    total,
    totalPages,
    pageSize,
  };
}
