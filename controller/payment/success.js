// Required 3rd Party Modules
const config = require("config");
const jwt = require("jsonwebtoken");
const checksum_lib = require("../../payment/paytm/checksum");
const PLAN_PRICES = require("../../payment/plans");

// Database Connection
const User = require("../../models/user");

// Required 3rd Party Modules
const nodemailer = require("nodemailer");
const { google } = require("googleapis");
const Oauth2 = google.auth.OAuth2;

// Configuration Setup
const SYNAPSE_EMAIL = config.get("MAIL.EMAIL");
const CLIENT_ID = config.get("MAIL.CLIENT_ID");
const CLIENT_SECRET = config.get("MAIL.CLIENT_SECRET");
const REDIRECT_URL = config.get("MAIL.REDIRECT_URL");
const REFRESH_TOKEN = config.get("MAIL.REFRESH_TOKEN");
const SECRET_KEY = config.get("COOKIES.SECRET_KEY");
const EXPECTED_MID = config.get("PAYMENT.MID");
const MKEY = config.get("PAYMENT.MKEY");

// OAuth2 Client Setup
const oauth2Client = new Oauth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URL);
if (REFRESH_TOKEN) {
  oauth2Client.setCredentials({
    refresh_token: REFRESH_TOKEN
  });
}

function extractPaytmParams(body) {
  const params = {};
  for (const [key, value] of Object.entries(body || {})) {
    if (key === "CHECKSUMHASH") {
      continue;
    }
    if (typeof value === "string" || typeof value === "number") {
      params[key] = String(value);
    }
  }
  return params;
}

module.exports = (req, res) => {
  res.set("Cache-Control", "no-cache, no-store, must-revalidate");
  if (!SECRET_KEY || !EXPECTED_MID || !MKEY) {
    return res.status(500).send("Server configuration error");
  }

  const { UserToken } = req.cookies || {};
  if (!UserToken) {
    return res.status(401).redirect("/");
  }

  jwt.verify(UserToken, SECRET_KEY, (jwtErr, authData) => {
    if (jwtErr || !authData || !authData.data) {
      return res.status(401).redirect("/");
    }

    const { _id, type } = authData.data;
    const body = req.body || {};
    const { MID, RESPCODE, TXNAMOUNT, ORDERID, STATUS, CHECKSUMHASH } = body;

    if (STATUS !== "TXN_SUCCESS" || RESPCODE !== "01") {
      return res.redirect(`/services/${encodeURIComponent(type || "")}`);
    }

    if (
      typeof CHECKSUMHASH !== "string" ||
      MID !== EXPECTED_MID ||
      typeof ORDERID !== "string" ||
      !ORDERID
    ) {
      return res.status(403).send("Invalid payment verification");
    }

    const expectedAmount = PLAN_PRICES[type];
    if (!expectedAmount || Number(TXNAMOUNT) !== Number(expectedAmount)) {
      return res.status(403).send("Payment amount mismatch");
    }

    const paytmParams = extractPaytmParams(body);
    if (!checksum_lib.verifychecksum(paytmParams, MKEY, CHECKSUMHASH)) {
      return res.status(403).send("Invalid payment checksum");
    }

    User.findOneAndUpdate(
      { _id, payment: false },
      { order_id: ORDERID, payment: true },
      { new: true },
      async (dbErr, result) => {
        if (!result || dbErr) {
          return res.send("We will send you an email soon. :)");
        }
        try {
          const tokenResponse = await oauth2Client.getAccessToken();
          const accessToken =
            typeof tokenResponse === "string"
              ? tokenResponse
              : tokenResponse && tokenResponse.token;

          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              type: "OAuth2",
              user: SYNAPSE_EMAIL,
              clientId: CLIENT_ID,
              clientSecret: CLIENT_SECRET,
              refreshToken: REFRESH_TOKEN,
              accessToken
            }
          });

          await transporter.sendMail({
            from: `Meet Shah <${SYNAPSE_EMAIL}>`,
            to: result.email,
            subject: "Successful",
            html: "Success",
            attachments: []
          });
          return res.send("success");
        } catch (mailErr) {
          console.error("Failed to send confirmation email:", mailErr);
          return res.status(500).send("Payment confirmed, email delivery failed");
        }
      }
    );
  });
};
