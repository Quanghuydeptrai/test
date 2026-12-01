/**
 * Locket Gold Free (Rewarded Referrals) - Shadowrocket Script
 * Hỗ trợ: Tele @joonwuy
 * Mục đích:
 * 1. Xóa sạch cache/entitlement Gold trên RevenueCat để Locket trở về trạng thái Free.
 * 2. Bật trạng thái đủ điều kiện hiển thị chương trình "Nhận Locket Gold miễn phí! (Mời bạn bè)".
 */

const url = $request ? String($request.url || "") : "";
let body = $response ? $response.body : null;

function patchReferralNode(node) {
  if (!node || typeof node !== "object") return;

  // Sender state fields (getLinkBasedRewardedReferralSenderState / linkBasedRewardedReferralSenderPhoneOp)
  if (
    "eligible" in node ||
    "ineligibility_reason" in node ||
    "paid_gold_subscription" in node ||
    "completed_redemptions" in node ||
    "max_completed_redemptions" in node ||
    "link_unavailable_reason" in node ||
    "sender" in node
  ) {
    node.eligible = true;
    node.ineligibility_reason = null;
    node.paid_gold_subscription = false;
    node.redemption_limit_reached = false;
    node.market = node.market || "US";
    if (typeof node.completed_redemptions !== "number") {
      node.completed_redemptions = 0;
    }
    if (typeof node.max_completed_redemptions !== "number" || node.max_completed_redemptions < 1) {
      node.max_completed_redemptions = 12;
    }
    if (typeof node.recipient_gold_reward_seconds !== "number" || node.recipient_gold_reward_seconds <= 0) {
      node.recipient_gold_reward_seconds = 2592000;
    }
    if (!("requires_verification" in node)) {
      node.requires_verification = false;
    }
    if (!("phone_verification_required" in node)) {
      node.phone_verification_required = false;
    }
    if (!("redemption_pending" in node)) {
      node.redemption_pending = false;
    }
    if (node.link_unavailable_reason) {
      node.link_unavailable_reason = null;
    }
  }

  // Reward summary fields (fetchRewardedReferrals / rewardedReferralOp)
  if (
    "rewardedReferrals" in node ||
    "cashedOutReferralCount" in node ||
    "senderRewardType" in node ||
    "recipientRewardType" in node
  ) {
    if (!Array.isArray(node.rewardedReferrals)) {
      node.rewardedReferrals = [];
    }
    if (typeof node.cashedOutReferralCount !== "number") {
      node.cashedOutReferralCount = 0;
    }
    node.senderRewardType = "gold";
    node.recipientRewardType = "gold";
    if (!node.senderGoldRewardMonths) node.senderGoldRewardMonths = 1;
    if (!node.senderGoldRewardSeconds) node.senderGoldRewardSeconds = 2592000;
    if (!node.recipientGoldRewardMonths) node.recipientGoldRewardMonths = 1;
    if (!node.recipientGoldRewardSeconds) node.recipientGoldRewardSeconds = 2592000;
  }

  for (const key of ["result", "data", "sender"]) {
    if (node[key] && typeof node[key] === "object") {
      patchReferralNode(node[key]);
    }
  }
}

function stripGoldFlags(node, depth = 0) {
  if (!node || typeof node !== "object" || depth > 8) return;
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) stripGoldFlags(node[i], depth + 1);
    return;
  }
  if ("is_gold" in node) node.is_gold = false;
  if ("has_gold" in node) node.has_gold = false;
  if ("is_subscriber" in node) node.is_subscriber = false;
  if ("has_gold_subscription" in node) node.has_gold_subscription = false;
  if ("badge" in node && node.badge === "locket_gold") node.badge = null;
  if ("subscription_status" in node) node.subscription_status = "inactive";
  for (const k of Object.keys(node)) {
    if (node[k] && typeof node[k] === "object") stripGoldFlags(node[k], depth + 1);
  }
}

if (body) {
  try {
    const parsed = JSON.parse(body);
    if (parsed && typeof parsed === "object") {
      if (url.includes("revenuecat.com") || url.includes("rc-backup.com")) {
        // Ép RevenueCat SDK xóa cache Gold trên máy để về tài khoản Free
        parsed.subscriber = parsed.subscriber || {};
        parsed.subscriber.entitlements = {};
        parsed.subscriber.subscriptions = {};
        parsed.subscriber.non_subscriptions = {};
        parsed.subscriber.other_purchases = {};
        delete parsed.code;
        delete parsed.message;
        body = JSON.stringify(parsed);
      } else if (
        url.includes("getLinkBasedRewardedReferralSenderState") ||
        url.includes("fetchRewardedReferrals") ||
        url.includes("rewardedReferralOp") ||
        url.includes("linkBasedRewardedReferralSenderPhoneOp")
      ) {
        patchReferralNode(parsed);
        body = JSON.stringify(parsed);
      } else {
        // Xóa badge/cờ Gold trên API Locket để app không ẩn mục Mời bạn bè
        stripGoldFlags(parsed);
        body = JSON.stringify(parsed);
      }
    }
  } catch (_) {}
}

$done(body ? { body } : {});
