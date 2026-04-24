const zlib = require("zlib");
const { URL } = require("url");
const fs = require("fs");
const Logger = require("./logger");

class KnowB4Decode {
  constructor(options) {
    this.options = options;
    this.schema = null;
    this.domain = null;
    this.urlEncoded = options.url ? options.url.trim() : "";
    this.urlDecoded = null;
  }

  static zlibDecompressNoCrc(data) {
    try {
      return zlib.inflateSync(data, {
        windowBits: zlib.constants.MAX_WBITS + 32,
      });
    } catch (ex) {
      Logger.LogError(`Zlib decompression error: ${ex.message || ex}`);
      return Buffer.from("");
    }
  }

  static gzipDecompressRawData(data) {
    const gzipPrefix = Buffer.from("1f8b080000000000", "hex");
    const gzipData = Buffer.concat([gzipPrefix, data]);
    return zlib.gunzipSync(gzipData);
  }

  static bytesPrintEscaped(data) {
    const hexstringesc = Array.from(data)
      .map((byte) => `\\x${byte.toString(16).padStart(2, "0")}`)
      .join("");
    console.log(hexstringesc);
  }

  static bytesWriteOut(data, filename) {
    fs.writeFileSync(filename, data);
  }

  decode() {
    if (!this.urlEncoded) {
      Logger.LogError("URL is not specified");
      return false;
    }

    let parsed;
    try {
      parsed = new URL(this.urlEncoded);
    } catch (ex) {
      Logger.LogError("URL is not a valid URL");
      return false;
    }

    this.schema = parsed.protocol.replace(":", "");
    this.domain = parsed.hostname;

    const base64Url = parsed.searchParams.get("Base64Url");
    if (!base64Url) {
      Logger.LogError("Encoded URL is not a valid knowb4 URL");
      return false;
    }

    const normalized = decodeURIComponent(base64Url)
      .replace(/_/g, "/")
      .replace(/-/g, "+");

    let originalUrlZipped;
    try {
      originalUrlZipped = Buffer.from(normalized, "base64");
    } catch (ex) {
      Logger.LogError(`Base64 decode error: ${ex.message || ex}`);
      return false;
    }

    const decompressed = KnowB4Decode.zlibDecompressNoCrc(originalUrlZipped);
    if (!decompressed || decompressed.length === 0) {
      return false;
    }

    this.urlDecoded = decompressed.toString("utf-8");
    return true;
  }

  static AnalyzeURL(url) {
    let parsed;
    try {
      parsed = new URL(url);
    } catch (ex) {
      Logger.LogError("Decoded URL is not a valid URL");
      return;
    }

    const schema = parsed.protocol.replace(":", "");
    if (schema !== "https") {
      Logger.LogWarning("Decoded URL is not using HTTPS schema");
    }
  }
}

module.exports = {
  KnowB4Decode,
};
