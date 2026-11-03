/**
 * Locket Gold VIP - Mở khóa gói RevenueCat
 * Hỗ trợ: Tele @joonwuy
 * Mục đích: Giả lập phản hồi từ RevenueCat để kích hoạt gói Locket Gold VIP vĩnh viễn (locket_1600_1y).
 */

const purchaseDate = "2024-05-18T08:30:00Z";
const expiresDate = "2099-12-31T23:59:59Z";

let obj = {};
try {
  obj = JSON.parse($response.body);
} catch (e) {
  obj = {};
}

obj.Attention = "Locket Gold VIP - Kích hoạt thành công! Hỗ trợ: Tele @joonwuy";

const subscription = {
  auto_resume_date: null,
  display_name: "locket_1600_1y",
  is_sandbox: false,
  ownership_type: "PURCHASED",
  billing_issues_detected_at: null,
  management_url: "https://apps.apple.com/account/subscriptions",
  period_type: "normal",
  price: {
    amount: 399000,
    currency: "VND"
  },
  expires_date: expiresDate,
  grace_period_expires_date: null,
  refunded_at: null,
  unsubscribe_detected_at: null,
  original_purchase_date: purchaseDate,
  purchase_date: purchaseDate,
  store: "app_store",
  store_transaction_id: "2000001108724193"
};

const entitlement = {
  grace_period_expires_date: null,
  purchase_date: purchaseDate,
  original_purchase_date: purchaseDate,
  product_identifier: "locket_1600_1y",
  expires_date: expiresDate,
  ownership_type: "PURCHASED",
  store: "app_store"
};

obj.subscriber = obj.subscriber || {};
obj.subscriber.first_seen = purchaseDate;
obj.subscriber.original_purchase_date = purchaseDate;
obj.subscriber.management_url = "https://apps.apple.com/account/subscriptions";
obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
obj.subscriber.entitlements = obj.subscriber.entitlements || {};

// Đăng ký gói locket_1600_1y
obj.subscriber.subscriptions["locket_1600_1y"] = subscription;

// Cấp quyền các entitlement Gold / gold / pro / vip / premium
obj.subscriber.entitlements["Gold"] = entitlement;
obj.subscriber.entitlements["gold"] = entitlement;
obj.subscriber.entitlements["pro"] = entitlement;
obj.subscriber.entitlements["vip"] = entitlement;
obj.subscriber.entitlements["premium"] = entitlement;

$done({ body: JSON.stringify(obj) });
