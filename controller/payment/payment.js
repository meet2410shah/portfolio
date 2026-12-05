// Required 3rd Party Modules
const crypto = require("crypto");
const config = require("config");
const jwt = require("jsonwebtoken");
const checksum_lib = require("../../payment/paytm/checksum");
const PLAN_PRICES = require("../../payment/plans");

// Configuration Setup
const SECRET_KEY = config.get("COOKIES.SECRET_KEY");
const URL = config.get("SERVER.URL");
const MID = config.get("PAYMENT.MID");
const MKEY = config.get("PAYMENT.MKEY");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

module.exports = (req, res) => {
  res.set("Cache-Control", "no-cache, no-store, must-revalidate");
  if (!SECRET_KEY || !MID || !MKEY) {
    return res.status(500).send("Server configuration error");
  }

  const { UserToken } = req.cookies || {};
  if (!UserToken) {
    return res.status(401).redirect("/");
  }

  jwt.verify(UserToken, SECRET_KEY, (err, authData) => {
    if (err || !authData || !authData.data) {
      return res.status(401).redirect("/");
    }

    const { email, type, contact } = authData.data;
    const TXN_AMOUNT = PLAN_PRICES[type];
    if (!TXN_AMOUNT) {
      return res.status(400).redirect("/");
    }

    const randomSuffix = crypto.randomBytes(8).toString("hex");
    const ORDER_ID = `ORDER_ID_${randomSuffix}`;
    const CUST_ID = `CUSTOMER_ID_${randomSuffix}`;
    const MOBILE_NO = `${contact}`;
    const EMAIL = `${email}`;
    const CALLBACK_URL = `${URL}/payment/success`;

    const paytmParams = {
      MID,
      CHANNEL_ID: "WEB",
      WEBSITE: "DEFAULT",
      INDUSTRY_TYPE_ID: "Retail",
      ORDER_ID,
      CUST_ID,
      TXN_AMOUNT,
      MOBILE_NO,
      EMAIL,
      CALLBACK_URL
    };

    checksum_lib.genchecksum(paytmParams, MKEY, (checksumErr, checksum) => {
      if (checksumErr || !checksum) {
        return res.status(500).redirect("/");
      }
      const url = "https://securegw.paytm.in/order/process";
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.write("<html><head><title>Merchant Checkout Page</title></head><body>");
      res.write("<center><h1>Please do not refresh this page...</h1></center>");
      res.write(`<form method="post" action="${escapeHtml(url)}" name="paytm_form">`);
      for (const key of Object.keys(paytmParams)) {
        res.write(
          `<input type="hidden" name="${escapeHtml(key)}" value="${escapeHtml(paytmParams[key])}">`
        );
      }
      res.write(
        `<input type="hidden" name="CHECKSUMHASH" value="${escapeHtml(checksum)}">`
      );
      res.write("</form>");
      res.write('<script type="text/javascript">document.paytm_form.submit();</script>');
      res.write("</body></html>");
      res.end();
    });
  });
};
