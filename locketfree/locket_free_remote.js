/**
 * Locket Gold Free - Firebase Remote Config US Region Script
 * Hỗ trợ: Tele @joonwuy
 * Mục đích: Đổi vùng request Remote Config sang US để app nhận cấu hình hiển thị
 * chương trình "Nhận Locket Gold miễn phí!" mà KHÔNG kích hoạt Gold giả.
 */

if (typeof $response === "undefined" || !$response) {
  // http-request phase
  let body = $request && $request.body ? $request.body : null;
  if (body) {
    try {
      const obj = JSON.parse(body);
      if (obj && typeof obj === "object") {
        obj.countryCode = "US";
        obj.languageCode = "en-US";
        obj.timeZone = "America/Los_Angeles";
        body = JSON.stringify(obj);
      }
    } catch (_) {}
  }
  $done(body ? { body } : {});
} else {
  // http-response phase
  let body = $response.body || null;
  if (body) {
    try {
      const obj = JSON.parse(body);
      if (obj && typeof obj === "object") {
        obj.state = "UPDATE";
        obj.entries = obj.entries || {};
        if (!obj.entries.rewarded_referral_rule_url) {
          obj.entries.rewarded_referral_rule_url = "https://help.locket.com/en/articles/14881586-locket-friend-fund-rules";
        }
        body = JSON.stringify(obj);
      }
    } catch (_) {}
  }
  $done(body ? { body } : {});
}
