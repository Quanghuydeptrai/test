/**
 * Locket Gold VIP - Xóa ETag Headers
 * Author: LAMDev (dalymmo.com)
 * Mục đích: Xóa ETag để tránh phản hồi 304 Not Modified từ RevenueCat, luôn nhận phản hồi mới nhất.
 */

function setHeaderValue(headers, key, value) {
  const lowerKey = key.toLowerCase();
  if (lowerKey in headers) {
    headers[lowerKey] = value;
  } else {
    headers[key] = value;
  }
}

const modifiedHeaders = ($request && $request.headers) ? $request.headers : {};

// Làm rỗng các giá trị header ETag
setHeaderValue(modifiedHeaders, "X-RevenueCat-ETag", "");
setHeaderValue(modifiedHeaders, "x-revenuecat-etag", "");
setHeaderValue(modifiedHeaders, "If-None-Match", "");
setHeaderValue(modifiedHeaders, "if-none-match", "");

// Xóa hoàn toàn các trường ETag khỏi request headers
delete modifiedHeaders["X-RevenueCat-ETag"];
delete modifiedHeaders["x-revenuecat-etag"];
delete modifiedHeaders["If-None-Match"];
delete modifiedHeaders["if-none-match"];

$done({ headers: modifiedHeaders });
