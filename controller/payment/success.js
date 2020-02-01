// Required 3rd Party Modules
const config = require(`config`);
const jwt = require(`jsonwebtoken`);
const checksum_lib = require(`../../payment/paytm/checksum`);

// Database Connection
const User = require(`../../models/user`);

// Required 3rd Party Modules
const nodemailer = require(`nodemailer`);
const { google } = require(`googleapis`);
const Oauth2 = google.auth.OAuth2;

// Configuration Setup
const SYNAPSE_EMAIL = config.get(`MAIL.EMAIL`);
const CLIENT_ID = config.get(`MAIL.CLIENT_ID`);
const CLIENT_SECRET = config.get(`MAIL.CLIENT_SECRET`);
const REDIRECT_URL = config.get(`MAIL.REDIRECT_URL`);
const REFRESH_TOKEN = config.get(`MAIL.REFRESH_TOKEN`);
const SECRET_KEY = config.get(`COOKIES.SECRET_KEY`);
const MKEY = config.get(`PAYMENT.MKEY`);

// OAuth2 CLient Setup
const oauth2Client = new Oauth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URL);
oauth2Client.setCredentials({
  refresh_token: REFRESH_TOKEN
});

module.exports = (req, res) => {
  res.set(`Cache-Control`, `no-cache, no-store, must-revalidate`);
  let paytmChecksum = "";
  let paytmParams = {};
  const {
    CURRENCY,
    GATEWAYNAME,
    RESPMSG,
    BANKNAME,
    PAYMENTMODE,
    MID,
    RESPCODE,
    TXNID,
    TXNAMOUNT,
    ORDERID,
    STATUS,
    BANKTXNID,
    EMAIL,
    MOBILE_NO,
    TXNDATE,
    CHECKSUMHASH
  } = req.body;
  received_data = {
    CURRENCY,
    GATEWAYNAME,
    RESPMSG,
    BANKNAME,
    PAYMENTMODE,
    MID,
    RESPCODE,
    TXNID,
    TXNAMOUNT,
    ORDERID,
    STATUS,
    BANKTXNID,
    EMAIL,
    MOBILE_NO,
    TXNDATE,
    CHECKSUMHASH
  };
  if (STATUS == "TXN_SUCCESS" && RESPCODE == "01") {
    const { UserToken } = req.cookies;
    jwt.verify(UserToken, SECRET_KEY, (err, authData) => {
      if (err) {
        return res.status(401).redirect(`/`);
      } else {
        const { _id } = authData.data;
        User.findByIdAndUpdate(
          _id,
          { order_id: ORDERID, payment: true },
          { new: true },
          (err, result) => {
            if (!result || err) {
              return res.send("We will send you an email soon. :)");
            }
            const accessToken = oauth2Client.getAccessToken();
            let transporter = nodemailer.createTransport({
              service: "gmail",
              auth: {
                type: "OAuth2",
                user: SYNAPSE_EMAIL,
                clientId: CLIENT_ID,
                clientSecret: CLIENT_SECRET,
                refreshToken: REFRESH_TOKEN,
                accessToken: accessToken
              }
            });
            transporter.sendMail(
              {
                from: `Meet Shah <${SYNAPSE_EMAIL}>`,
                to: `${result.email}`,
                subject: "Successful",
                html: `Success`,
                attachments: []
              },
              (err, info) => {
                if (err) {
                  return res.send(`ERROR ${err}`);
                }
                return res.send(`success`);
              }
            );
          }
        );
      }
    });
  } else {
    const { UserToken } = req.cookies;
    jwt.verify(UserToken, SECRET_KEY, (err, authData) => {
      if (err) {
        return res.status(401).redirect(`/`);
      } else {
        const { type } = authData.data;
        res.redirect(`/services/${type}`);
      }
    });
  }
};
