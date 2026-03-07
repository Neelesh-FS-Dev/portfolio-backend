/**
 * Paginate an array.
 * @param {Array}  data   - full array
 * @param {number} page   - 1-indexed page number (default 1)
 * @param {number} limit  - items per page (default 10, max 50)
 * @returns {{ data, pagination }}
 */
function paginate(data, page = 1, limit = 10) {
  const p     = Math.max(1, parseInt(page, 10));
  const l     = Math.min(50, Math.max(1, parseInt(limit, 10)));
  const total = data.length;
  const pages = Math.ceil(total / l);
  const start = (p - 1) * l;
  const end   = start + l;

  return {
    data: data.slice(start, end),
    pagination: {
      total,
      page:     p,
      limit:    l,
      pages,
      hasNext:  p < pages,
      hasPrev:  p > 1,
    },
  };
}

module.exports = paginate;
