'use strict';

/** HTML-escape text and attribute values. */
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
const pad2 = (n) => String(n).padStart(2, '0');
const join = (arr, fn) => arr.map(fn).join('');

module.exports = { e, pad2, join };
