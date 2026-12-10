// RevenueCat subscriber entitlement forge (generic).
// Rewrites /v1/subscribers/* responses: activates "premium" far-future.
try {
  const body = JSON.parse($response.body);
  const sub = body.subscriber || (body.subscriber = {});
  const now = new Date().toISOString();
  const exp = "2999-12-28T11:13:20Z";
  const first = sub.first_seen || now;
  const product = "blocker.ios.subscription.yearly";
  sub.entitlements = sub.entitlements || {};
  sub.entitlements.premium = {
    grace_period_expires_date: null,
    purchase_date: first,
    product_identifier: product,
    expires_date: exp
  };
  sub.subscriptions = sub.subscriptions || {};
  if (!sub.subscriptions[product]) {
    sub.subscriptions[product] = {
      is_sandbox: false,
      period_type: "normal",
      billing_issues_detected_at: null,
      unsubscribe_detected_at: null,
      expires_date: exp,
      grace_period_expires_date: null,
      original_purchase_date: first,
      purchase_date: first,
      store: "app_store",
      product_identifier: product
    };
  }
  console.log("[rc-unlock] " + $request.url);
  $done({ body: JSON.stringify(body) });
} catch (e) {
  console.log("[rc-unlock] error: " + e);
  $done({});
}
