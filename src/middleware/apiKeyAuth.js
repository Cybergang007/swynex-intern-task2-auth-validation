const crypto = require("crypto");

function apiKeyAuth(req, res, next) {
  const expected = process.env.API_KEY;
  const provided = req.get("x-api-key");
console.log("Expected key exists:", !!expected);
console.log("Expected key length:", expected?.length);
console.log("Received key exists:", !!provided);
console.log("Received key length:", provided?.length);
console.log("Keys match:", expected === provided);
  if (!expected) {
    return res.status(500).json({
      success: false,
      error: { code: "AUTH_NOT_CONFIGURED", message: "API authentication is not configured." }
    });
  }

  const providedBuffer = typeof provided === "string" ? Buffer.from(provided) : Buffer.alloc(0);
  const expectedBuffer = Buffer.from(expected);

  if (providedBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(providedBuffer, expectedBuffer)) {
    return res.status(401).json({
      success: false,
      error: { code: "UNAUTHORIZED", message: "A valid x-api-key header is required." }
    });
  }

  next();
}

module.exports = apiKeyAuth;
