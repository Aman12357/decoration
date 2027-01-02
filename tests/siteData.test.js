import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_CATALOG_ITEMS,
  CAKES,
  DECORATION_PACKAGES,
  applySiteContent,
  buildWhatsAppUrl,
  findCatalogItem,
  formatPrice,
} from '../src/data/siteData.js';

test('formats Indian rupee prices without decimal noise', () => {
  assert.equal(formatPrice(4999), '₹4,999');
});

test('creates a WhatsApp enquiry URL with an encoded message', () => {
  const url = new URL(buildWhatsAppUrl('Hello, I need a birthday setup'));
  assert.equal(url.hostname, 'wa.me');
  assert.equal(url.searchParams.get('text'), 'Hello, I need a birthday setup');
});

test('adds custom decoration products once and preserves selected themes', () => {
  const id = 'test-decoration-phase-6';
  const slug = 'test-decoration-phase-6';
  const key = `product:${id}`;
  const saved = {
    isCustom: true,
    kind: 'decoration',
    name: 'Automated Test Decoration',
    slug,
    category: 'Automated Test Category',
    price: 1250,
    image: '',
    themeIds: ['barbie', 'unicorn'],
  };

  try {
    applySiteContent({ [key]: saved });
    assert.equal(findCatalogItem('decoration', slug)?.price, 1250);
    assert.deepEqual(findCatalogItem('decoration', slug)?.themeIds, ['barbie', 'unicorn']);

    applySiteContent({ [key]: saved });
    assert.equal(DECORATION_PACKAGES.filter(item => item.id === id).length, 1);
    assert.equal(ALL_CATALOG_ITEMS.filter(item => item.id === id).length, 1);
  } finally {
    applySiteContent({});
    for (const list of [DECORATION_PACKAGES, CAKES]) {
      const index = list.findIndex(item => item.id === id);
      if (index !== -1) list.splice(index, 1);
    }
    ALL_CATALOG_ITEMS.splice(0, ALL_CATALOG_ITEMS.length, ...DECORATION_PACKAGES, ...CAKES);
  }
});

test('parses custom cake weight prices and exposes the first weight as its starting price', () => {
  const id = 'test-cake-phase-6';
  const key = `product:${id}`;
  const saved = {
    isCustom: true,
    kind: 'cake',
    name: 'Automated Test Cake',
    slug: id,
    category: 'Automated Test Cakes',
    price: 599,
    weightPrices: '0.5 kg = 599\n1 kg = 999\n2 kg = 1799',
  };

  try {
    applySiteContent({ [key]: saved });
    const item = findCatalogItem('cake', id);
    assert.equal(item?.price, 599);
    assert.deepEqual(item?.weights, [
      { label: '0.5 kg', price: 599 },
      { label: '1 kg', price: 999 },
      { label: '2 kg', price: 1799 },
    ]);
  } finally {
    applySiteContent({});
    const index = CAKES.findIndex(item => item.id === id);
    if (index !== -1) CAKES.splice(index, 1);
    ALL_CATALOG_ITEMS.splice(0, ALL_CATALOG_ITEMS.length, ...DECORATION_PACKAGES, ...CAKES);
  }
});
