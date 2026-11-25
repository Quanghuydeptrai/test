/**
 * Locket Gold VIP - Xóa ETag & Cache Headers
 * Hỗ trợ: Tele @joonwuy
 * Mục đích: Xóa ETag và If-None-Match để tránh phản hồi 304 / NO_CHANGE từ RevenueCat và Firebase Remote Config.
 */

const modifiedHeaders = ($request && $request.headers) ? Object.assign({}, $request.headers) : {};
const headersToDelete = new Set([
  "x-revenuecat-etag",
  "if-none-match",
  "if-modified-since",
  "etag"
]);

for (const key of Object.keys(modifiedHeaders)) {
  if (headersToDelete.has(key.toLowerCase())) {
    delete modifiedHeaders[key];
  }
}

$done({ headers: modifiedHeaders });
