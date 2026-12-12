"use strict";

// temp 0.9.4 passes only its tracked literal paths and maxBusyTries.
// This is not a general rimraf implementation: no glob expansion or shell.
const fs = require("node:fs");
const path = require("node:path");

function optionsFor(target, options) {
  if (typeof target !== "string" || !path.isAbsolute(target) ||
      path.resolve(target) === path.parse(path.resolve(target)).root) {
    throw new TypeError("Temporary cleanup requires an absolute non-root path");
  }
  const retries = options?.maxBusyTries ?? 3;
  if (!Number.isInteger(retries) || retries < 0 || retries > 10) {
    throw new TypeError("Invalid temporary cleanup retry count");
  }
  return { recursive: true, force: true, maxRetries: retries, retryDelay: 100 };
}

function remove(target, options, callback) {
  if (typeof options === "function") {
    callback = options;
    options = undefined;
  }
  if (typeof callback !== "function") {
    throw new TypeError("Temporary cleanup requires a callback");
  }
  let nativeOptions;
  try {
    nativeOptions = optionsFor(target, options);
  } catch (error) {
    process.nextTick(callback, error);
    return;
  }
  fs.rm(target, nativeOptions, callback);
}

remove.sync = function removeSync(target, options) {
  fs.rmSync(target, optionsFor(target, options));
};

module.exports = remove;
