"use strict";

const net = require("node:net");

/**
 * Sends raw ESC/POS bytes directly over TCP (Port 9100) to a local Ethernet (LAN) thermal printer.
 */
function sendToLanPrinter({ host, port = 9100, buffer, timeoutMs = 5000 }) {
  return new Promise((resolve, reject) => {
    if (!host) {
      return reject(new Error("LAN printer host IP is not configured"));
    }
    let settled = false;
    const done = (err, info) => {
      if (settled) return;
      settled = true;
      if (err) reject(err);
      else resolve(info);
    };

    const socket = net.createConnection({ host, port: Number(port) || 9100 });
    socket.setTimeout(timeoutMs);

    socket.on("connect", () => {
      socket.write(buffer, (writeErr) => {
        if (writeErr) {
          socket.destroy();
          return done(writeErr);
        }
        socket.end();
      });
    });

    socket.on("close", (hadError) => {
      if (!hadError) {
        done(null, { host, port: Number(port) || 9100, bytes: buffer.length });
      }
    });

    socket.on("timeout", () => {
      socket.destroy();
      done(new Error(`Printer timeout (${host}:${port})`));
    });

    socket.on("error", (err) => {
      socket.destroy();
      done(err);
    });
  });
}

module.exports = { sendToLanPrinter };
