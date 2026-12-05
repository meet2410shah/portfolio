"use strict";
var crypt = require("./crypt");
var crypto = require("crypto");

// mandatory flag: when set, only mandatory parameters are added to checksum
function paramsToString(params, mandatoryflag, mandatoryParams) {
  var data = "";
  var tempKeys = Object.keys(params || {});
  tempKeys.sort();
  tempKeys.forEach(function(key) {
    if (key === "CHECKSUMHASH") {
      return;
    }
    var rawValue = params[key];
    var value =
      rawValue === null || typeof rawValue === "undefined"
        ? ""
        : String(rawValue);
    if (value.includes("REFUND") || value.includes("|") || value === "null") {
      value = "";
    }
    if (!mandatoryflag || (Array.isArray(mandatoryParams) && mandatoryParams.indexOf(key) !== -1)) {
      data += value + "|";
    }
  });
  return data;
}

function genchecksum(params, key, cb) {
  let data = paramsToString(params);
  crypt.gen_salt(4, function(err, salt) {
    if (err) {
      return cb(err);
    }
    try {
      var sha256 = crypto
        .createHash("sha256")
        .update(data + salt)
        .digest("hex");
      var check_sum = sha256 + salt;
      var encrypted = crypt.encrypt(check_sum, key);
      return cb(undefined, encrypted);
    } catch (e) {
      return cb(e);
    }
  });
}

function genchecksumbystring(params, key, cb) {
  crypt.gen_salt(4, function(err, salt) {
    if (err) {
      return cb(err);
    }
    try {
      var sha256 = crypto
        .createHash("sha256")
        .update(params + "|" + salt)
        .digest("hex");
      var check_sum = sha256 + salt;
      var encrypted = crypt.encrypt(check_sum, key);
      return cb(undefined, encrypted);
    } catch (e) {
      return cb(e);
    }
  });
}

function verifychecksum(params, key, checksumhash) {
  if (typeof checksumhash !== "string" || !checksumhash || !key) {
    return false;
  }
  try {
    var data = paramsToString(params, false);
    var cleaned = checksumhash.replace(/[\r\n]/g, "");
    var temp = decodeURIComponent(cleaned);
    var checksum = crypt.decrypt(temp, key);
    if (typeof checksum !== "string" || checksum.length <= 4) {
      return false;
    }
    var salt = checksum.substr(checksum.length - 4);
    var sha256 = checksum.substr(0, checksum.length - 4);
    var hash = crypto
      .createHash("sha256")
      .update(data + salt)
      .digest("hex");
    var hashBuf = Buffer.from(hash, "utf8");
    var shaBuf = Buffer.from(sha256, "utf8");
    return hashBuf.length === shaBuf.length && crypto.timingSafeEqual(hashBuf, shaBuf);
  } catch (e) {
    return false;
  }
}

function verifychecksumbystring(params, key, checksumhash) {
  if (typeof checksumhash !== "string" || !checksumhash || !key) {
    return false;
  }
  try {
    var checksum = crypt.decrypt(checksumhash, key);
    if (typeof checksum !== "string" || checksum.length <= 4) {
      return false;
    }
    var salt = checksum.substr(checksum.length - 4);
    var sha256 = checksum.substr(0, checksum.length - 4);
    var hash = crypto
      .createHash("sha256")
      .update(params + "|" + salt)
      .digest("hex");
    var hashBuf = Buffer.from(hash, "utf8");
    var shaBuf = Buffer.from(sha256, "utf8");
    return hashBuf.length === shaBuf.length && crypto.timingSafeEqual(hashBuf, shaBuf);
  } catch (e) {
    return false;
  }
}

function genchecksumforrefund(params, key, cb) {
  var data = paramsToStringrefund(params);
  crypt.gen_salt(4, function(err, salt) {
    if (err) {
      return cb(err);
    }
    try {
      var sha256 = crypto
        .createHash("sha256")
        .update(data + salt)
        .digest("hex");
      var check_sum = sha256 + salt;
      var encrypted = crypt.encrypt(check_sum, key);
      params.CHECKSUM = encodeURIComponent(encrypted);
      return cb(undefined, params);
    } catch (e) {
      return cb(e);
    }
  });
}

function paramsToStringrefund(params, mandatoryflag, mandatoryParams) {
  var data = "";
  var tempKeys = Object.keys(params || {});
  tempKeys.sort();
  tempKeys.forEach(function(key) {
    if (key === "CHECKSUMHASH") {
      return;
    }
    var rawValue = params[key];
    var value =
      rawValue === null || typeof rawValue === "undefined"
        ? ""
        : String(rawValue);
    if (value.includes("|") || value === "null") {
      value = "";
    }
    if (!mandatoryflag || (Array.isArray(mandatoryParams) && mandatoryParams.indexOf(key) !== -1)) {
      data += value + "|";
    }
  });
  return data;
}

module.exports.genchecksum = genchecksum;
module.exports.verifychecksum = verifychecksum;
module.exports.verifychecksumbystring = verifychecksumbystring;
module.exports.genchecksumbystring = genchecksumbystring;
module.exports.genchecksumforrefund = genchecksumforrefund;
