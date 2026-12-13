/**
 * Returns one page of the items plus the paging info.
 * Missing or invalid page/limit fall back to page 1 / limit 10, limit is capped at 100.
 */
function paginate(items, pageQuery, limitQuery) {
  let page = parseInt(pageQuery, 10);
  if (!(page >= 1)) page = 1;

  let limit = parseInt(limitQuery, 10);
  if (!(limit >= 1)) limit = 10;
  if (limit > 100) limit = 100;

  const start = (page - 1) * limit;
  return {
    pagination: {
      page,
      limit,
      totalItems: items.length,
      totalPages: Math.ceil(items.length / limit),
    },
    data: items.slice(start, start + limit),
  };
}

module.exports = { paginate };
