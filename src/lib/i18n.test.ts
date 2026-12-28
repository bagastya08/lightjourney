// Run: node --test src/lib/i18n.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { EN_PAGES } from './i18n.ts';
import { PRICELIST, rupiah } from './pricelist.ts';

test('/en never reaches admin or API pages', () => {
  for (const ok of ['/en', '/en/', '/en/works', '/en/works/abc', '/en/booking', '/en/proof/ABC']) assert.ok(EN_PAGES.test(ok), ok);
  for (const no of ['/en/admin', '/en/api/admin/settings', '/en/works/a/b', '/english', '/en//admin', '/works']) assert.ok(!EN_PAGES.test(no), no);
});

test('every package has a price and both languages', () => {
  for (const g of PRICELIST) {
    assert.ok(g.title && g.titleEn);
    for (const k of g.packages) assert.ok(k.name && k.nameEn && k.price >= 500000 && !!k.detail === !!k.detailEn, k.name);
  }
  assert.equal(rupiah(1350000), 'Rp 1.350.000');
  assert.equal(rupiah(1350000, 'en'), 'Rp 1,350,000');
});
