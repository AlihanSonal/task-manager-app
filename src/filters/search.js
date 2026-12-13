/**
 * Case-insensitive "contains" search over the given fields.
 * Example: searchItems(tasks, 'report', ['title', 'description'])
 */
function searchItems(items, search, fields) {
  const term = typeof search === 'string' ? search.trim().toLowerCase() : '';
  if (term === '') return items;

  return items.filter((item) => fields.some((field) => String(item[field] ?? '').toLowerCase().includes(term)));
}

module.exports = { searchItems };
