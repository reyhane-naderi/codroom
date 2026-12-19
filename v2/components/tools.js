"use client";
import { useState } from "react";
import {
  toolCatalog, calculateSubnet, parsePrefix, convertDecimal, generatePassword, formatJson,
  encodeBase64, decodeBase64, convertTimestamp, storageUnits, speedUnits, storageCapacity,
  transferDuration, raidCapacity, lookupMac
} from "../lib/tools.js";

const errors = {
 "invalid-ip": ["Enter a valid IPv4 address (four octets from 0 to 255).", "یک IPv4 معتبر شامل چهار عدد بین ۰ تا ۲۵۵ وارد کنید."],
 "invalid-prefix": ["Enter a prefix from /0 to /32 or a contiguous subnet mask.", "پیشوند /0 تا /32 یا یک ماسک پیوسته وارد کنید."],
 "invalid-integer": ["Enter a decimal whole number of at most 1,000 digits.", "عدد صحیح ده‌دهی حداکثر هزار رقمی وارد کنید."],
 "invalid-length": ["Choose a password length from 8 to 128.", "طول رمز را بین ۸ تا ۱۲۸ انتخاب کنید."],
 "invalid-groups": ["Select at least one character group.", "حداقل یک گروه کاراکتر انتخاب کنید."],
 "crypto-unavailable": ["Secure browser randomness is not available.", "مولد تصادفی امن مرورگر در دسترس نیست."],
 "too-large": ["Input exceeds the size limit.", "ورودی از حداکثر حجم مجاز بیشتر است."],
 "invalid-json": ["The input is not valid JSON.", "متن واردشده JSON معتبر نیست."],
 "invalid-base64": ["Enter valid standard Base64 representing UTF-8 text.", "Base64 استاندارد حاوی متن UTF-8 وارد کنید."],
 "invalid-date": ["Enter a valid timestamp or ISO date including timezone.", "زمان Unix یا تاریخ ISO معتبر همراه منطقه زمانی وارد کنید."],
 "invalid-number": ["Enter a finite, valid non-negative number; speed and drive size must be positive.", "عدد معتبر و نامنفی وارد کنید؛ سرعت و اندازه دیسک باید مثبت باشند."],
 "invalid-efficiency": ["Efficiency must be above 0 and at most 100%.", "بازده باید بیشتر از صفر و حداکثر ۱۰۰ درصد باشد."],
 "invalid-drives": ["Enter a whole number of drives (1–100,000).", "تعداد دیسک باید عدد صحیح بین ۱ تا ۱۰۰٬۰۰۰ باشد."],
 "invalid-raid": ["Not enough drives for this RAID level or RAID 10 drive count is not even.", "تعداد دیسک کافی نیست یا تعداد دیسک RAID 10 زوج نیست."],
 "invalid-csv": ["Select valid IEEE MA-L, MA-M or MA-S CSV files.", "فایل CSV معتبر MA-L، MA-M یا MA-S از IEEE انتخاب کنید."],
 "invalid-mac": ["Enter a valid 48-bit MAC address.", "آدرس MAC معتبر ۴۸ بیتی وارد کنید."]
};
const ipTools = new Set(["ip-subnet-calculator", "network-broadcast-calculator", "cidr-calculator", "usable-ip-calculator"]);
const toASCII = (value) => String(value).replace(/[۰-۹]/g, c => String(c.charCodeAt(0)-1776)).replace(/[٠-٩]/g, c => String(c.charCodeAt(0)-1632)).replace(/٫/g, ".");
const precise = value => typeof value === "number" ? (Number.isSafeInteger(value) ? String(value) : String(Number(value.toPrecision(10)))) : value;

export default function ToolPanel({ slug, locale = "en" }) {
  // Remount the form if navigating from one tool to another.
  return <Calculator key={slug + locale} slug={slug} locale={locale}/>;
}

function Calculator({ slug, locale }) {
  const fa = locale === "fa";
  const t = (en, persian) => fa ? persian : en;
  const tool = toolCatalog.find(item => item.slug === slug);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState("");
  const [mode, setMode] = useState("seconds");

  if (!tool) return null;
  const label = (name, children) => <label className="tool-field"><span>{name}</span>{children}</label>;
  const field = (labelText, name, value, inputMode = "text") => label(labelText,
    <input required name={name} defaultValue={value} inputMode={inputMode} dir="ltr" autoComplete="off" spellCheck={false}/>);
  const select = (labelText, name, options, value) => label(labelText,
    <select name={name} defaultValue={value}>{options.map(option => {
      const [key, caption] = Array.isArray(option) ? option : [option, option];
      return <option key={key} value={key}>{caption}</option>;
    })}</select>);
  const area = (labelText, name, defaultValue) => label(labelText,
    <textarea name={name} defaultValue={defaultValue} rows={7} maxLength={400000} dir="auto" spellCheck={false}/>);
  const output = (name, value) => [name, precise(value)];
  const rowsFromSubnet = data => [
    output(t("Network / CIDR", "شبکه / CIDR"), data.cidr),
    output(t("Subnet mask", "ماسک شبکه"), data.mask),
    output(t("Wildcard mask", "ماسک Wildcard"), data.wildcard),
    output(t("Network / range start", "آدرس شبکه / شروع محدوده"), data.network),
    output(t("Range end", "انتهای محدوده"), data.lastAddress),
    output(t("Broadcast", "آدرس Broadcast"), data.broadcast ?? t("Not applicable", "کاربرد ندارد")),
    output(t("First usable", "اولین IP قابل استفاده"), data.firstHost),
    output(t("Last usable", "آخرین IP قابل استفاده"), data.lastHost),
    output(t("Total addresses", "تعداد کل آدرس‌ها"), data.total),
    output(t("Usable addresses", "تعداد آدرس قابل استفاده"), data.usable)
  ];

  async function submit(event) {
    event.preventDefault();
    setResult(null); setError(""); setCopied(""); setBusy(true);
    const data = new FormData(event.currentTarget);
    const get = name => String(data.get(name) ?? "");
    const num = name => toASCII(get(name));
    try {
      let next;
      if (ipTools.has(slug)) {
        const input = num("ip") || "0.0.0.0";
        const subnet = calculateSubnet(input, num("prefix"));
        if (slug === "usable-ip-calculator") {
          next = { rows: [
            output("CIDR", "/" + subnet.prefix),
            output(t("Total addresses", "تعداد کل آدرس‌ها"), subnet.total),
            output(t("Usable addresses", "آدرس‌های قابل استفاده"), subnet.usable)
          ] };
        } else next = { rows: rowsFromSubnet(subnet) };
        if (subnet.prefix === 31) next.note = t("Both addresses are usable only under the point-to-point /31 convention (RFC 3021).", "هر دو آدرس فقط طبق قرارداد لینک نقطه‌به‌نقطه /31 (RFC 3021) قابل استفاده هستند.");
        if (subnet.prefix === 32) next.note = t("/32 specifies a single host route, not a broadcast subnet.", "/32 یک مسیر تک‌میزبان است، نه زیرشبکه دارای Broadcast.");
      } else if (slug === "number-base-converter") {
        const n = convertDecimal(num("number"));
        next = { rows: [output(t("Decimal", "ده‌دهی"), n.decimal), output(t("Binary", "دودویی"), n.binary), output(t("Hexadecimal", "شانزدهی"), n.hex)] };
      } else if (slug === "password-generator") {
        next = { text: generatePassword(num("length"), data.getAll("groups")), secret: true };
      } else if (slug === "json-formatter") {
        next = { text: formatJson(get("input"), Number(get("indent"))) };
      } else if (slug === "base64-converter") {
        next = { text: get("action") === "decode" ? decodeBase64(get("input")) : encodeBase64(get("input")) };
      } else if (slug === "unix-timestamp-converter") {
        const d = convertTimestamp(num("date"), get("mode"));
        next = { rows: [output("UTC", d.utc), output(t("Unix seconds", "ثانیه Unix"), d.seconds), output(t("Unix milliseconds", "میلی‌ثانیه Unix"), d.milliseconds)] };
      } else if (slug === "bandwidth-calculator") {
        const d = transferDuration(num("size"), get("sizeUnit"), num("speed"), get("speedUnit"), num("efficiency"));
        next = { rows: [output(t("Seconds", "ثانیه"), d.seconds), output(t("Minutes", "دقیقه"), d.minutes), output(t("Hours", "ساعت"), d.hours), output(t("Days", "روز"), d.days)],
          note: t("Idealized estimate; overhead, latency and congestion can increase the actual duration.", "این تخمین ایده‌آل است؛ سربار، تأخیر و ازدحام می‌توانند مدت واقعی را افزایش دهند.") };
      } else if (slug === "storage-capacity-calculator") {
        next = { rows: Object.entries(storageCapacity(num("size"), get("sizeUnit"))).map(([name,value]) => output(name,value)) };
      } else if (slug === "raid-capacity-calculator") {
        const d = raidCapacity(num("drives"), num("size"), get("sizeUnit"), get("raid"));
        next = { rows: [
          output(t("Raw capacity (bytes)", "ظرفیت خام (بایت)"), d.raw),
          output(t("Usable capacity (bytes)", "ظرفیت قابل استفاده (بایت)"), d.usable),
          output(t("Redundancy overhead (bytes)", "سربار افزونگی (بایت)"), d.overhead),
          output(t("Usable TB", "ترابایت قابل استفاده"), d.usableTB),
          output(t("Usable TiB", "تبی‌بایت قابل استفاده"), d.usableTiB),
          output(t("Usable percentage", "درصد قابل استفاده"), precise(d.percent) + "%")
        ], note: t("RAID is not a backup. RAID 0 and JBOD provide no redundancy; actual usable capacity depends on your implementation.", "RAID جایگزین پشتیبان‌گیری نیست. RAID 0 و JBOD افزونگی ندارند و ظرفیت واقعی به پیاده‌سازی شما بستگی دارد.") };
      } else if (slug === "mac-vendor-lookup") {
        const files = data.getAll("registry").filter(file => file?.size > 0);
        if (!files.length) throw Error("invalid-csv");
        if (files.length > 3 || files.some(file => file.size > 20 * 1024 * 1024)) throw Error("too-large");
        // Files are read in this browser; no file, address or result is transmitted.
        const match = lookupMac(get("mac"), await Promise.all(files.map(file => file.text())));
        if (match.status === "matched") next = { rows: [
          output(t("Organization / registrant", "سازمان / مالک بلوک"), match.organization),
          output(t("Assignment prefix", "پیشوند بلوک"), match.prefix),
          output(t("Registry", "رجیستری"), match.registry)
        ] };
        else next = { note: ({
          "not-found": t("No assignment was found in the selected files. Try the remaining registry lists.", "در فایل‌های انتخابی پیشوندی یافت نشد؛ فهرست‌های دیگر IEEE را هم بررسی کنید."),
          "multicast": t("This is a group/multicast address; it does not identify a unique device.", "این آدرس گروهی/Multicast است و یک دستگاه مشخص را شناسایی نمی‌کند."),
          "local": t("This locally administered address may be randomized and does not reliably identify an IEEE registrant.", "این آدرس توسط کاربر/سیستم محلی تعیین شده و ممکن است تصادفی باشد؛ مالک IEEE قابل تشخیص نیست.")
        })[match.status] };
      }
      setResult(next);
    } catch (e) {
      const message = errors[e.message] || [ "Unable to complete this calculation.", "محاسبه انجام نشد." ];
      setError(message[fa ? 1 : 0]);
    } finally { setBusy(false); }
  }
  async function copyResult() {
    try {
      const value = result.text ?? result.rows.map(([key,val]) => key + ": " + val).join("\n");
      await navigator.clipboard.writeText(value);
      setCopied(t("Copied", "کپی شد"));
    } catch {
      setCopied(t("Copy unavailable. Select the result manually.", "کپی خودکار ممکن نیست؛ خروجی را به‌صورت دستی انتخاب کنید."));
    }
  }

  return <section className="tool-panel" dir={fa ? "rtl" : "ltr"} lang={locale}>
    {!tool.available ? <div className="tool-note" role="status">{t("DNS queries are not enabled in this deployment. A dedicated, validated and rate-limited backend is required before this tool can run.", "پرس‌وجوی DNS در این نسخه فعال نیست. پیش از اجرا به Backend اختصاصی با اعتبارسنجی ورودی و محدودیت مصرف نیاز است.")}</div>
    : <form className="tool-form" onSubmit={submit}>
      {ipTools.has(slug) && <>
        {slug !== "usable-ip-calculator" && field(t("IPv4 address (or address/prefix)", "آدرس IPv4 (یا آدرس/پیشوند)"), "ip", slug === "cidr-calculator" ? "192.168.10.70" : "192.168.10.70")}
        {field(t("Prefix length or subnet mask", "طول پیشوند یا ماسک شبکه"), "prefix", slug === "cidr-calculator" ? "255.255.255.224" : "26")}
        {slug !== "usable-ip-calculator" && <small className="tool-note">{t("When the address includes a prefix, it is used instead of the separate mask field.", "اگر آدرس، پیشوند داشته باشد همان پیشوند به جای فیلد ماسک جداگانه استفاده می‌شود.")}</small>}
      </>}
      {slug === "number-base-converter" && field(t("Decimal integer", "عدد صحیح ده‌دهی"), "number", "255", "numeric")}
      {slug === "password-generator" && <>
        {field(t("Length (8–128, 16+ recommended)", "طول (۸ تا ۱۲۸، حداقل ۱۶ پیشنهاد می‌شود)"), "length", "20", "numeric")}
        <fieldset className="tool-field">
          <legend>{t("Character groups", "گروه‌های کاراکتر")}</legend>
          {[
            ["upper", t("Uppercase letters", "حروف بزرگ")],
            ["lower", t("Lowercase letters", "حروف کوچک")],
            ["digits", t("Digits", "اعداد")],
            ["symbols", t("Symbols", "نمادها")]
          ].map(([value, name]) => <label key={value} className="tool-checkbox"><input type="checkbox" name="groups" value={value} defaultChecked/> {name}</label>)}
        </fieldset>
      </>}
      {slug === "json-formatter" && <>
        {area("JSON", "input", '{"name":"Codroom","active":true}')}
        {select(t("Indentation", "تورفتگی"), "indent", [["2", "2"], ["4", "4"], ["0", t("Minified", "فشرده")]], "2")}
      </>}
      {slug === "base64-converter" && <>
        {select(t("Operation", "عملیات"), "action", [["encode", t("Encode", "کدگذاری")], ["decode", t("Decode", "کدگشایی")]], "encode")}
        {area(t("Text or Base64", "متن یا Base64"), "input", "Codroom")}
      </>}
      {slug === "unix-timestamp-converter" && <>
        {label(t("Input type", "نوع ورودی"), <select name="mode" value={mode} onChange={event => { setMode(event.target.value); setResult(null); setError(""); }}>
          <option value="seconds">{t("Unix seconds", "ثانیه Unix")}</option>
          <option value="milliseconds">{t("Unix milliseconds", "میلی‌ثانیه Unix")}</option>
          <option value="iso">{t("ISO date with timezone", "تاریخ ISO با منطقه زمانی")}</option>
        </select>)}
        <div key={mode}>{field(t("Input", "ورودی"), "date", mode === "iso" ? "1970-01-01T00:00:00Z" : "0")}</div>
      </>}
      {["bandwidth-calculator", "storage-capacity-calculator", "raid-capacity-calculator"].includes(slug) && <>
        {slug === "raid-capacity-calculator" && field(t("Number of drives", "تعداد دیسک"), "drives", "4", "numeric")}
        {field(slug === "raid-capacity-calculator" ? t("Capacity of each drive", "ظرفیت هر دیسک") : t("Size", "حجم"), "size", slug === "raid-capacity-calculator" ? "2" : "1", "decimal")}
        {select(t("Size unit", "واحد حجم"), "sizeUnit", Object.keys(storageUnits), slug === "bandwidth-calculator" ? "GB" : "TB")}
      </>}
      {slug === "bandwidth-calculator" && <>
        {field(t("Link speed", "سرعت لینک"), "speed", "100", "decimal")}
        {select(t("Speed unit (bits per second)", "واحد سرعت (بیت بر ثانیه)"), "speedUnit", Object.keys(speedUnits), "Mbps")}
        {field(t("Transfer efficiency (%)", "بازده انتقال (%)"), "efficiency", "100", "decimal")}
      </>}
      {slug === "raid-capacity-calculator" && select("RAID", "raid", ["0","1","5","6","10","JBOD"], "5")}
      {slug === "mac-vendor-lookup" && <>
        {field(t("48-bit MAC address", "آدرس MAC ۴۸ بیتی"), "mac", "00:11:22:33:44:55")}
        <p><a href={tool.url} target="_blank" rel="noopener noreferrer">{t("Download official IEEE registry CSV lists", "دریافت فایل‌های CSV رجیستری رسمی IEEE")}</a></p>
        {label(t("Select one to three IEEE CSV files (max 20 MB each)", "یک تا سه فایل CSV از IEEE انتخاب کنید (حداکثر ۲۰ مگابایت برای هر فایل)"),
          <input type="file" name="registry" accept=".csv,text/csv" multiple required/>)}
      </>}
      <button className="tool-button" type="submit" disabled={busy}>{busy ? t("Processing…", "در حال پردازش…") : slug === "password-generator" ? t("Generate password", "تولید رمز") : slug === "mac-vendor-lookup" ? t("Look up locally", "جستجو در مرورگر") : t("Calculate / Convert", "محاسبه / تبدیل")}</button>
    </form>}
    {error && <p className="tool-error" role="alert">{error}</p>}
    {result && <div className="tool-result" aria-live="polite">
      <h2>{t("Result", "نتیجه")}</h2>
      {result.rows && <dl className="tool-result-list">{result.rows.map(([name,value]) =>
        <div key={name}><dt>{name}</dt><dd dir="auto">{value}</dd></div>)}</dl>}
      {result.text !== undefined && <pre className="tool-output" dir="auto">{result.text || t("(Empty result)", "(نتیجه خالی)")}</pre>}
      {result.note && <p className="tool-note">{result.note}</p>}
      {(result.rows || result.text !== undefined) && <button className="tool-button tool-copy" type="button" onClick={copyResult}>{t("Copy result", "کپی نتیجه")}</button>}
      {copied && <span role="status">{copied}</span>}
    </div>}
    {tool.available && <p className="tool-note">{t("Calculations run locally in your browser. Inputs and results are not sent to Codroom.", "محاسبات در مرورگر شما انجام می‌شوند. ورودی و نتیجه به Codroom ارسال نمی‌شوند.")}</p>}
  </section>;
}
