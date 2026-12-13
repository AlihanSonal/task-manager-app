const fs = require('fs');
const path = require('path');

/**
 * JSON file helpers used instead of a database.
 *
 * They are synchronous on purpose: a route reads, changes and writes the file in one
 * go, so two requests can never interleave and overwrite each other's changes.
 * Fine for testing; a real database replaces this file later.
 */

/** Returns the array stored in the file ([] if the file is missing or empty). */
function readJson(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8');
  return raw.trim() === '' ? [] : JSON.parse(raw);
}

/** Saves the data as pretty JSON (creates the folder/file if needed). */
function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { readJson, writeJson };
