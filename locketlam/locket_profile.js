/**
 * Locket Gold VIP - Giữ Huy hiệu Gold luôn BẬT & Đồng bộ hồ sơ
 * Hỗ trợ: Tele @joonwuy
 * Mục đích:
 * 1. Chặn request changeProfileInfo và trả về badge locket_gold ngay lập tức.
 * 2. Can thiệp response từ API Locket để gán badge locket_gold vào mọi object user profile.
 */

const url = $request ? $request.url : "";

function injectBadge(target) {
  if (!target || typeof target !== "object") return;

  // Nếu object chứa thông tin profile (có badge, uid, username, first_name hoặc phone_number)
  if (
    "badge" in target ||
    "uid" in target ||
    "username" in target ||
    "first_name" in target ||
    "phone_number" in target
  ) {
    target.badge = "locket_gold";
    target.badge_tier = "gold";
    target.tier = "gold";
    target.subscription_tier = "gold";
    target.is_gold = true;
    target.is_subscriber = true;
    target.has_gold = true;
    target.holiday_effects = true;
    target.holiday_frames = true;
    target.camera_filters = true;
    target.show_badge = true;
  }

  // Đệ quy duyệt qua các object con
  for (let key in target) {
    if (
      target.hasOwnProperty(key) &&
      typeof target[key] === "object" &&
      target[key] !== null
    ) {
      injectBadge(target[key]);
    }
  }
}

if (url.includes("changeProfileInfo")) {
  // Mock response khi người dùng đổi thông tin profile
  const mockHeaders = {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*"
  };
  const badgeData = {
    badge: "locket_gold",
    badge_tier: "gold",
    is_gold: true,
    success: true
  };

  $done({
    response: {
      status: 200,
      headers: mockHeaders,
      body: JSON.stringify({
        data: badgeData,
        result: badgeData
      })
    }
  });
} else {
  let body = $response ? $response.body : null;
  if (body) {
    try {
      let obj = JSON.parse(body);
      injectBadge(obj);
      body = JSON.stringify(obj);
    } catch (e) {}
  }
  $done({ body: body });
}
