import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {templateCatalog,domains,shopGroups,templatePrice,domainPrice,templatePath,formatPrice} from '../lib/shop-catalog.js';
test('exactly 20 independent bilingual templates and 18 unique conceptual photos',()=>{
  assert.equal(templateCatalog.length,20);
  assert.equal(new Set(templateCatalog.map(t=>t.slug)).size,20);
  assert.deepEqual(templateCatalog.filter(t=>!t.actual).map(t=>t.photo).sort((a,b)=>a-b),Array.from({length:18},(_,i)=>i));
  for(const t of templateCatalog){
    assert.match(t.slug,/^[a-z0-9-]+$/);assert.ok(shopGroups[t.group]);
    for(const lang of ['fa','en']){
      assert.ok(t.name[lang]);assert.ok(t.description[lang]);assert.ok(t.headline[lang]);assert.equal(t.features[lang].length,3);
      assert.equal(templatePath(lang,t.slug),'/'+lang+'/shop/'+t.slug);
    }
    if(t.actual)assert.ok(existsSync(new URL('../public/shop-'+t.actual+'.webp',import.meta.url)));
  }
  for(const n of [1,2])assert.ok(existsSync(new URL('../public/shop-concepts-'+n+'.webp',import.meta.url)));
});
test('domain status, pricing and linked template routes are exact',()=>{
  assert.equal(templatePrice,15000000);assert.equal(domainPrice,1500000);
  assert.deepEqual(domains.filter(d=>d.sold).map(d=>d.name).sort(),['goldooone.ir','takmiz.ir']);
  assert.deepEqual(domains.filter(d=>!d.sold).map(d=>d.name).sort(),['codroom.ir','dnsclub.ir','petstor.ir']);
  for(const d of domains)assert.ok(templateCatalog.find(t=>t.slug===d.slug));
  assert.equal(formatPrice(templatePrice,'en'),'15,000,000');
  assert.equal(formatPrice(domainPrice,'fa'),'۱٬۵۰۰٬۰۰۰');
});
