import test from "node:test";
import assert from "node:assert/strict";
import {
 calculateSubnet, parsePrefix, convertDecimal, generatePassword, formatJson,
 encodeBase64, decodeBase64, convertTimestamp, storageCapacity, transferDuration,
 raidCapacity, lookupMac, toolCatalog
} from "../lib/tools.js";

test("IPv4 subnet calculation, mask and edge prefixes", () => {
  const d = calculateSubnet("192.168.10.70/26");
  assert.equal(d.cidr,"192.168.10.64/26");
  assert.equal(d.mask,"255.255.255.192");
  assert.equal(d.broadcast,"192.168.10.127");
  assert.equal(d.firstHost,"192.168.10.65");
  assert.equal(d.lastHost,"192.168.10.126");
  assert.equal(d.usable,62);
  assert.equal(calculateSubnet("255.255.255.255",0).total,2**32);
  assert.equal(calculateSubnet("255.255.255.255",0).broadcast,"255.255.255.255");
  const pair = calculateSubnet("10.0.0.3/31");
  assert.equal(pair.firstHost,"10.0.0.2");
  assert.equal(pair.lastHost,"10.0.0.3");
  assert.equal(pair.broadcast,null);
  assert.equal(pair.usable,2);
  assert.equal(calculateSubnet("255.255.255.255/32").usable,1);
  assert.equal(parsePrefix("255.255.255.224"),27);
  assert.throws(()=>parsePrefix("255.0.255.0"));
  assert.throws(()=>calculateSubnet("1.2.3.256/24"));
  assert.throws(()=>calculateSubnet("1.2.3.4/33"));
});

test("number conversion preserves large signed integers", () => {
  assert.deepEqual(convertDecimal("255"), {decimal:"255", binary:"11111111", hex:"FF"});
  assert.equal(convertDecimal("18446744073709551615").hex,"FFFFFFFFFFFFFFFF");
  assert.equal(convertDecimal("-256").binary,"-100000000");
});
test("password includes selected groups", () => {
  const password = generatePassword(32, ["upper","lower","digits","symbols"]);
  assert.equal(password.length,32);
  assert.match(password,/[A-Z]/);
  assert.match(password,/[a-z]/);
  assert.match(password,/[0-9]/);
  assert.match(password,/[^A-Za-z0-9]/);
  assert.throws(()=>generatePassword(7, ["upper"]));
  assert.throws(()=>generatePassword(20, []));
});
test("JSON formatting preserves data and rejects invalid input", () => {
  assert.equal(formatJson('{"x":9007199254740993,"foo":"a\\n b","x":2}',0),'{"x":9007199254740993,"foo":"a\\n b","x":2}');
  assert.equal(formatJson('{"a":[1,2],"b":{}}',2),'{\n  "a": [\n    1,\n    2\n  ],\n  "b": {}\n}');
  assert.throws(()=>formatJson("{a:42}"));
});
test("Unicode Base64 round-trip and invalid input", () => {
  assert.equal(encodeBase64("Codroom"),"Q29kcm9vbQ==");
  assert.equal(decodeBase64(encodeBase64("ریحانه 🌍")),"ریحانه 🌍");
  assert.throws(()=>decodeBase64("???"));
  assert.throws(()=>decodeBase64("/w=="));
});
test("timestamps preserve offset and validate dates", () => {
  assert.equal(convertTimestamp("0","seconds").utc,"1970-01-01T00:00:00.000Z");
  assert.equal(convertTimestamp("1970-01-01T03:30:00+03:30","iso").seconds,0);
  assert.equal(convertTimestamp("0.5","seconds").milliseconds,500);
  assert.throws(()=>convertTimestamp("2025-02-29T00:00:00Z","iso"));
  assert.throws(()=>convertTimestamp("2025-02-28T00:00:00","iso"));
});
test("storage, bandwidth and RAID calculations", () => {
  assert.equal(storageCapacity(1,"TB").B,1e12);
  assert.equal(storageCapacity(1,"GiB").B,2**30);
  assert.equal(transferDuration(1,"GB",100,"Mbps",100).seconds,80);
  assert.equal(transferDuration(1,"GB",100,"Mbps",50).seconds,160);
  assert.equal(raidCapacity(4,2,"TB","5").usableTB,6);
  assert.equal(raidCapacity(4,2,"TB","6").usableTB,4);
  assert.throws(()=>raidCapacity(5,2,"TB","10"));
});
test("IEEE file lookup uses most specific prefix and ignores randomized addresses", () => {
  // Synthetic registry fixture for unit testing only, not a live vendor database.
  const registry = 'Registry,Assignment,Organization Name,Organization Address\nMA-L,001122,"Test, Company",Street\nMA-S,001122334,Test Specific,Street\n';
  assert.equal(lookupMac("00:11:22:33:44:55",[registry]).organization,"Test Specific");
  assert.equal(lookupMac("00:11:22:99:44:55",[registry]).organization,"Test, Company");
  assert.equal(lookupMac("02:11:22:33:44:55",[registry]).status,"local");
  assert.equal(lookupMac("01:11:22:33:44:55",[registry]).status,"multicast");
  assert.equal(lookupMac("00:AA:BB:33:44:55",[registry]).status,"not-found");
});
test("all catalog items have faithful bilingual metadata and DNS is visibly unavailable", () => {
  assert.equal(toolCatalog.length,14);
  assert.equal(new Set(toolCatalog.map(t => t.slug)).size,14);
  for(const tool of toolCatalog) assert.ok(tool.title.fa && tool.title.en && tool.description.fa && tool.description.en);
  assert.equal(toolCatalog.find(t=>t.slug==="dns-lookup").available,false);
});
