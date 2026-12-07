const form = document.getElementById("calcForm");
const ipInput = document.getElementById("ip");
const prefixInput = document.getElementById("prefix");
const errorEl = document.getElementById("error");

function parseIp(text) {
  const parts = text.trim().split(".");
  if (parts.length !== 4) return null;
  const octets = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const n = Number(part);
    if (n > 255) return null;
    octets.push(n);
  }
  return octets;
}

function parsePrefix(text) {
  if (!/^\d{1,2}$/.test(text.trim())) return null;
  const n = Number(text);
  if (n > 32) return null;
  return n;
}
function ipToInt(octets) {
  return ((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0;
}

function intToIp(n) {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  errorEl.textContent = "";

  const octets = parseIp(ipInput.value);
  const prefix = parsePrefix(prefixInput.value);

  if (octets === null) {
    errorEl.textContent = "Enter a valid IPv4 address, like 192.168.1.10.";
    return;
  }
  if (prefix === null) {
    errorEl.textContent = "Enter a prefix length from 0 to 32.";
    return;
  }

   const ipNumber = ipToInt(octets);
  console.log(ipNumber, intToIp(ipNumber));
});