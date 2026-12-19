// Codroom tools — deterministic, browser-safe calculations with no network calls.
const pair = (en, fa) => ({ en, fa });
const info = (slug, icon, en, fa, enDesc, faDesc, enExample, faExample, extra = {}) => ({
  slug, icon, title: pair(en, fa), description: pair(enDesc, faDesc),
  example: pair(enExample, faExample), available: true, ...extra
});
const ipSource = { source: "RFC 3021", url: "https://www.rfc-editor.org/rfc/rfc3021.html" };

export const toolCatalog = [
  info("ip-subnet-calculator", "network", "IP Subnet Calculator", "محاسبه زیرشبکه IP",
    "Find an IPv4 subnet's network, mask, broadcast and usable address range. /31 describes a point-to-point link and /32 a single host route.",
    "شبکه، ماسک، آدرس Broadcast و محدوده قابل استفاده IPv4 را محاسبه کنید. پیشوند /31 برای لینک نقطه‌به‌نقطه و /32 برای مسیر یک میزبان در نظر گرفته می‌شود.",
    "192.168.10.70/26 belongs to 192.168.10.64–192.168.10.127.", "آدرس 192.168.10.70/26 در بلوک 192.168.10.64 تا 192.168.10.127 قرار دارد.", ipSource),
  info("cidr-calculator", "calculator", "CIDR Calculator", "محاسبه CIDR",
    "Convert a contiguous IPv4 subnet mask to CIDR notation or enter an IP address with a prefix.",
    "ماسک پیوسته IPv4 را به نمایش CIDR تبدیل کنید یا آدرس و پیشوند را وارد کنید.",
    "255.255.255.224 = /27, a block of 32 addresses.", "ماسک 255.255.255.224 برابر /27 است؛ بلوکی شامل ۳۲ آدرس.", ipSource),
  info("number-base-converter", "binary", "Decimal, Binary & Hex Converter", "تبدیل دسیمال، باینری و هگز",
    "Convert a whole decimal number to binary and hexadecimal without floating-point rounding.",
    "یک عدد صحیح ده‌دهی را بدون خطای گرد کردن به مبنای دودویی و شانزده تبدیل کنید.",
    "Decimal 255 = binary 11111111 = hexadecimal FF.", "عدد ۲۵۵ در باینری 11111111 و در هگز FF است."),
  info("usable-ip-calculator", "hash", "Usable IP Calculator", "تعداد IP قابل استفاده",
    "Count total and usable IPv4 addresses for a network prefix, accounting for /31 and /32.",
    "تعداد آدرس‌های کل و قابل استفاده IPv4 را با در نظر گرفتن /31 و /32 محاسبه کنید.",
    "/24 has 256 total and 254 normally usable addresses.", "در /24 تعداد کل ۲۵۶ و تعداد قابل استفاده معمولاً ۲۵۴ است.", ipSource),
  info("network-broadcast-calculator", "git-branch", "Network & Broadcast Calculator", "آدرس شبکه و Broadcast",
    "Find the first and last addresses of an IPv4 subnet and its broadcast where applicable.",
    "ابتدا و انتهای بلوک و آدرس Broadcast را در صورت کاربرد محاسبه کنید.",
    "10.0.0.14/28 has network 10.0.0.0 and broadcast 10.0.0.15.", "در 10.0.0.14/28 آدرس شبکه 10.0.0.0 و Broadcast برابر 10.0.0.15 است.", ipSource),
  info("mac-vendor-lookup", "search", "MAC Address Vendor Lookup", "شناسایی سازنده آدرس MAC",
    "Download one or more official IEEE MA-L, MA-M or MA-S CSV lists, then search them locally. Registrant information identifies the block owner, not necessarily the device manufacturer.",
    "فایل‌های CSV رسمی MA-L، MA-M یا MA-S را از IEEE دریافت کرده و در مرورگر خود جستجو کنید. مالک بلوک لزوماً همان سازنده دستگاه نیست.",
    "Enter a 48-bit address such as 00:11:22:33:44:55 and select the downloaded registry files.", "یک آدرس ۴۸ بیتی مانند 00:11:22:33:44:55 وارد کرده و فایل‌های رجیستری را انتخاب کنید.",
    { source: "IEEE Registration Authority", url: "https://standards.ieee.org/products-programs/regauth/", requiresFile: true }),
  info("password-generator", "lock", "Secure Password Generator", "تولید رمز عبور امن",
    "Generate an independent random password with the browser's cryptographic random-number generator. Prefer long, unique passwords.",
    "با مولد تصادفی رمزنگاری‌شده مرورگر رمزی مستقل و تصادفی بسازید. رمزهای طولانی و منحصربه‌فرد را ترجیح دهید.",
    "Generate a 20-character password with letters, digits and symbols.", "یک رمز ۲۰ کاراکتری شامل حروف، اعداد و نمادها تولید کنید."),
  info("json-formatter", "braces", "JSON Formatter", "قالب‌بندی JSON",
    "Validate and format JSON text with indentation. Invalid JSON displays an error.",
    "متن JSON را اعتبارسنجی و با تورفتگی خوانا نمایش دهید. برای داده نامعتبر خطا نمایش داده می‌شود.",
    'Try {"name":"Codroom","active":true}.', 'برای نمونه {"name":"Codroom","active":true} را وارد کنید.'),
  info("base64-converter", "code", "Base64 Encoder / Decoder", "تبدیل Base64",
    "Encode Unicode text to standard Base64 and decode UTF-8 Base64 back to text. This encoding is not encryption.",
    "متن یونیکد را به Base64 استاندارد و معکوس تبدیل کنید. این روش رمزنگاری نیست.",
    "Codroom → Q29kcm9vbQ==", "Codroom ← Q29kcm9vbQ=="),
  info("unix-timestamp-converter", "clock", "Unix Timestamp Converter", "تبدیل زمان Unix",
    "Convert epoch seconds or milliseconds to UTC time, and an ISO date with explicit timezone to epoch.",
    "ثانیه یا میلی‌ثانیه Unix را به زمان UTC تبدیل کنید و برعکس، تاریخ ISO با منطقه زمانی مشخص را وارد کنید.",
    "0 seconds → 1970-01-01T00:00:00.000Z", "صفر ثانیه برابر 1970-01-01T00:00:00.000Z است."),
  info("bandwidth-calculator", "gauge", "Bandwidth Calculator", "محاسبه پهنای باند",
    "Estimate transfer duration for a file size and link speed, with optional transfer efficiency.",
    "مدت انتقال فایل را با توجه به اندازه و سرعت لینک و در صورت نیاز بازده انتقال تخمین بزنید.",
    "1 GB over a 100 Mbps link at 100% efficiency takes 80 seconds.", "انتقال ۱ گیگابایت با لینک ۱۰۰ مگابیت و بازده ۱۰۰٪، ۸۰ ثانیه زمان می‌برد."),
  info("storage-capacity-calculator", "hard-drive", "Storage Capacity Calculator", "محاسبه ظرفیت ذخیره‌سازی",
    "Convert between decimal SI capacities (GB, TB) and binary IEC capacities (GiB, TiB).",
    "ظرفیت‌های ده‌دهی SI مانند GB و TB را به ظرفیت دودویی IEC مانند GiB و TiB تبدیل کنید.",
    "1 TB = approximately 931.32 GiB.", "۱ ترابایت ده‌دهی معادل حدود ۹۳۱٫۳۲ گیبی‌بایت است."),
  info("raid-capacity-calculator", "database", "RAID Capacity Calculator", "محاسبه ظرفیت RAID",
    "Estimate usable capacity and redundancy overhead for equal-size drives. Formatting, spare disks and controller overhead are excluded.",
    "ظرفیت قابل استفاده و سربار افزونگی در دیسک‌های هم‌اندازه را تخمین بزنید؛ فرمت فایل، دیسک رزرو و سربار کنترلر حساب نمی‌شوند.",
    "Four 2 TB drives in RAID 5 provide approximately 6 TB usable before overhead.", "چهار دیسک ۲ ترابایتی در RAID 5 حدود ۶ ترابایت قابل استفاده دارند."),
  info("dns-lookup", "globe", "DNS Lookup", "جستجوی DNS",
    "Look up domain records when a validated, rate-limited DNS backend has been configured.",
    "پس از راه‌اندازی Backend امن با اعتبارسنجی ورودی و محدودیت درخواست، رکوردهای دامنه را جستجو کنید.",
    "Query an A, AAAA or MX record for a public domain.", "رکورد A، AAAA یا MX یک دامنه عمومی را بررسی کنید.",
    { available: false })
];

const fail = (code) => { throw new Error(code); };
export function parseIPv4(input) {
  const segments = String(input).trim().split(".");
  if (segments.length !== 4 || segments.some(s => !/^(?:0|[1-9]\d{0,2})$/.test(s) || Number(s) > 255)) {
    fail("invalid-ip");
  }
  return segments.reduce((sum, segment) => sum * 256 + Number(segment), 0);
}
export function formatIPv4(number) {
  if (!Number.isInteger(number) || number < 0 || number >= 2 ** 32) fail("invalid-ip");
  return [24, 16, 8, 0].map(shift => Math.floor(number / (2 ** shift)) % 256).join(".");
}
export function parsePrefix(input) {
  const text = String(input).trim();
  if (text.includes(".")) {
    const binary = parseIPv4(text).toString(2).padStart(32, "0");
    if (!/^1*0*$/.test(binary)) fail("invalid-prefix");
    return binary.replace(/0/g, "").length;
  }
  if (!/^\/?(?:0|[1-9]\d?)$/.test(text)) fail("invalid-prefix");
  const prefix = Number(text.replace("/", ""));
  if (prefix > 32) fail("invalid-prefix");
  return prefix;
}
export function calculateSubnet(ipInput, prefixInput) {
  // Arithmetic avoids signed 32-bit bitwise truncation for /0 and high-address networks.
  let ip = String(ipInput).trim();
  let prefix = prefixInput;
  if (ip.includes("/")) {
    const pieces = ip.split("/");
    if (pieces.length !== 2) fail("invalid-ip");
    [ip, prefix] = pieces;
  }
  const address = parseIPv4(ip);
  const length = parsePrefix(prefix);
  const total = 2 ** (32 - length);
  const start = Math.floor(address / total) * total;
  const end = start + total - 1;
  return {
    prefix: length,
    cidr: formatIPv4(start) + "/" + length,
    mask: formatIPv4((2 ** 32) - total),
    wildcard: formatIPv4(total - 1),
    network: formatIPv4(start),
    lastAddress: formatIPv4(end),
    broadcast: length >= 31 ? null : formatIPv4(end),
    firstHost: formatIPv4(start + (length >= 31 ? 0 : 1)),
    lastHost: formatIPv4(end - (length >= 31 ? 0 : 1)),
    total,
    usable: length >= 31 ? total : total - 2
  };
}

export function convertDecimal(value) {
  const text = String(value).trim();
  if (!/^[+-]?\d{1,1000}$/.test(text)) fail("invalid-integer");
  const n = BigInt(text);
  return { decimal: n.toString(), binary: n.toString(2), hex: n.toString(16).toUpperCase() };
}
function secureInt(maximum, cryptoApi = globalThis.crypto) {
  if (!cryptoApi?.getRandomValues) fail("crypto-unavailable");
  const range = 2 ** 32;
  const limit = range - range % maximum;
  const array = new Uint32Array(1);
  do { cryptoApi.getRandomValues(array); } while (array[0] >= limit);
  return array[0] % maximum;
}
export function generatePassword(length, groupNames, cryptoApi = globalThis.crypto) {
  length = Number(length);
  if (!Number.isInteger(length) || length < 8 || length > 128) fail("invalid-length");
  const sets = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    digits: "0123456789",
    symbols: "!@#$%^&*()-_=+[]{};:,.?"
  };
  const groups = [...new Set(groupNames)].filter(name => Object.hasOwn(sets, name)).map(name => sets[name]);
  if (!groups.length) fail("invalid-groups");
  const combined = groups.join("");
  const pick = group => group[secureInt(group.length, cryptoApi)];
  // Include one character from each selected group, then securely shuffle.
  const chars = groups.map(pick);
  while (chars.length < length) chars.push(pick(combined));
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureInt(i + 1, cryptoApi);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}
export function formatJson(input, indent = 2) {
  const text = String(input);
  if (text.length > 300000) fail("too-large");
  // Validate grammar with JSON.parse, but do not round-trip the parsed values:
  // formatting should preserve large integers, duplicate keys and string escaping.
  try { JSON.parse(text); } catch { fail("invalid-json"); }
  if (![0, 2, 4].includes(indent)) indent = 2;
  const tokens = text.match(/"(?:[^"\\]|\\.)*"|[^\s"{}\[\],:]+|[{}\[\],:]/g) || [];
  const output = [];
  let depth = 0;
  let length = 0;
  const append = piece => {
    length += piece.length;
    if (length > 1000000) fail("too-large");
    output.push(piece);
  };
  const newline = () => indent ? "\n" + " ".repeat(depth * indent) : "";
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i], previous = tokens[i - 1], next = tokens[i + 1];
    if (token === "{" || token === "[") {
      append(token);
      depth++;
      if (next !== "}" && next !== "]") append(newline());
    } else if (token === "}" || token === "]") {
      depth--;
      if (previous !== "{" && previous !== "[") append(newline());
      append(token);
    } else if (token === ",") { append("," + newline()); }
    else if (token === ":") append(indent ? ": " : ":");
    else append(token);
  }
  return output.join("");
}
export function encodeBase64(input) {
  if (String(input).length > 300000) fail("too-large");
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 8192) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return btoa(binary);
}
export function decodeBase64(input) {
  if (String(input).length > 400000) fail("too-large");
  const clean = input.replace(/\s/g, "");
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(clean)) fail("invalid-base64");
  try {
    const bytes = Uint8Array.from(atob(clean), c => c.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch { fail("invalid-base64"); }
}
export function convertTimestamp(value, mode) {
  let ms;
  const input = String(value).trim();
  if (mode === "iso") {
    // ISO string must include a timezone. Validate calendar components before Date.parse.
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2})$/.exec(input);
    if (!m) fail("invalid-date");
    const [,year,month,day,hour,minute,second = "0",,zone] = m;
    const y = Number(year), mo = Number(month);
    const leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
    const days = [31, leap ? 29 : 28,31,30,31,30,31,31,30,31,30,31];
    if (mo < 1 || mo > 12 || Number(day) < 1 || Number(day) > days[mo - 1] ||
        Number(hour) > 23 || Number(minute) > 59 || Number(second) > 59 ||
        (zone !== "Z" && (Number(zone.slice(1,3)) > 23 || Number(zone.slice(4)) > 59))) fail("invalid-date");
    ms = Date.parse(input);
  } else {
    if (!/^[+-]?\d+(?:\.\d+)?$/.test(input)) fail("invalid-date");
    ms = Number(input) * (mode === "seconds" ? 1000 : 1);
  }
  if (!Number.isFinite(ms) || Math.abs(ms) > 8640000000000000) fail("invalid-date");
  ms = Math.trunc(ms);
  return { utc: new Date(ms).toISOString(), seconds: ms / 1000, milliseconds: ms };
}
export const storageUnits = Object.freeze({ B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, PB: 1e15, KiB: 2**10, MiB: 2**20, GiB: 2**30, TiB: 2**40, PiB: 2**50 });
export const speedUnits = Object.freeze({ bps: 1, Kbps: 1e3, Mbps: 1e6, Gbps: 1e9, Tbps: 1e12 });
function numeric(value, allowZero = true) {
  if (String(value).trim() === "") fail("invalid-number");
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0 || (!allowZero && number === 0)) fail("invalid-number");
  return number;
}
export function storageCapacity(value, unit) {
  if (!Object.hasOwn(storageUnits, unit)) fail("invalid-number");
  const bytes = numeric(value) * storageUnits[unit];
  if (!Number.isFinite(bytes)) fail("invalid-number");
  return Object.fromEntries(Object.entries(storageUnits).map(([name, factor]) => [name, bytes / factor]));
}
export function transferDuration(size, sizeUnit, speed, speedUnit, efficiency = 100) {
  if (!Object.hasOwn(speedUnits, speedUnit)) fail("invalid-number");
  const percent = numeric(efficiency, false);
  if (percent > 100) fail("invalid-efficiency");
  const bits = storageCapacity(size, sizeUnit).B * 8;
  const seconds = bits / (numeric(speed, false) * speedUnits[speedUnit] * percent / 100);
  if (!Number.isFinite(seconds)) fail("invalid-number");
  return { seconds, minutes: seconds / 60, hours: seconds / 3600, days: seconds / 86400 };
}
export function raidCapacity(drives, size, sizeUnit, level) {
  const count = numeric(drives, false);
  if (!Number.isSafeInteger(count) || count > 100000) fail("invalid-drives");
  const bytes = storageCapacity(numeric(size, false), sizeUnit).B;
  const minimum = { "0": 2, "1": 2, "5": 3, "6": 4, "10": 4, JBOD: 1 }[level];
  if (!Number.isInteger(minimum) || count < minimum || (level === "10" && count % 2 !== 0)) fail("invalid-raid");
  let usableDisks = count;
  if (level === "1") usableDisks = 1;
  if (level === "5") usableDisks = count - 1;
  if (level === "6") usableDisks = count - 2;
  if (level === "10") usableDisks = count / 2;
  const raw = count * bytes;
  const usable = usableDisks * bytes;
  if (!Number.isFinite(raw)) fail("invalid-number");
  return { raw, usable, overhead: raw - usable, usableTB: usable / 1e12, usableTiB: usable / (2 ** 40), percent: usable / raw * 100 };
}

// CSV parsing handles quoted commas, escaped quotes, CRLF and UTF-8 BOM.
export function parseCsv(input) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  const text = String(input).replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i+1] === '"') { cell += '"'; i++; }
        else quoted = false;
      } else cell += c;
    } else if (c === '"' && cell === "") quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\r" || c === "\n") {
      if (c === "\r" && text[i+1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (quoted) fail("invalid-csv");
  if (row.length || cell) { row.push(cell); rows.push(row); }
  return rows;
}
export function lookupMac(address, csvTexts) {
  const value = String(address).trim();
  const valid = /^(?:[0-9a-f]{12}|[0-9a-f]{2}(?::[0-9a-f]{2}){5}|[0-9a-f]{2}(?:-[0-9a-f]{2}){5}|[0-9a-f]{4}(?:\.[0-9a-f]{4}){2})$/i;
  if (!valid.test(value)) fail("invalid-mac");
  const mac = value.replace(/[:.\-]/g, "").toUpperCase();
  const firstByte = parseInt(mac.slice(0,2), 16);
  if (firstByte & 1) return { status: "multicast" };
  if (firstByte & 2) return { status: "local" };
  let best = null;
  let recognized = false;
  for (const text of csvTexts) {
    const rows = parseCsv(text);
    if (!rows.length) continue;
    const header = rows[0].map(s => s.trim().toLowerCase());
    const registry = header.indexOf("registry"), assignment = header.indexOf("assignment"),
      organization = header.indexOf("organization name");
    if (registry < 0 || assignment < 0 || organization < 0) continue;
    recognized = true;
    for (const row of rows.slice(1)) {
      const prefix = (row[assignment] || "").trim().toUpperCase();
      const type = (row[registry] || "").trim().toUpperCase();
      if ({ "MA-L": 6, "MA-M": 7, "MA-S": 9 }[type] !== prefix.length || !/^[0-9A-F]+$/.test(prefix) || !mac.startsWith(prefix)) continue;
      if (!best || prefix.length > best.prefix.length) best = { registry: type, prefix, organization: (row[organization] || "").trim() };
    }
  }
  if (!recognized) fail("invalid-csv");
  return best ? { status: "matched", ...best } : { status: "not-found" };
}
