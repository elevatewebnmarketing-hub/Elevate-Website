/**
 * Self-check for spotting the same business twice. Run: npx tsx scripts/outreach.test.ts
 */
import assert from 'node:assert/strict';
import { matchKnown, parseImport, websiteHost } from '../lib/outreach';

assert.equal(websiteHost('https://www.Example.com/about'), 'example.com');
assert.equal(websiteHost('example.co.uk'), 'example.co.uk');
for (const shared of ['https://instagram.com/shop', 'www.facebook.com/shop', 'linktr.ee/shop', 'wa.me/234', '', 'not a site']) {
  assert.equal(websiteHost(shared), '', shared);
}

const known = [{ key: 'uk-bright-dental', website: 'https://brightdental.example/', email: 'hi@brightdental.example' }];
const { items } = parseImport({
  prospects: [
    { name: 'Bright Dental Ltd', website: 'www.brightdental.example/contact' }, // same site
    { name: 'Bright', email: 'HI@brightdental.example' }, // same email
    { country: 'UK', name: 'Smile One', website: 'smileone.example' }, // new
    { country: 'UK', name: 'Smile 1', website: 'https://smileone.example' }, // repeated in the same batch
    { country: 'UK', name: 'Insta A', website: 'instagram.com/a' },
    { country: 'UK', name: 'Insta B', website: 'instagram.com/b' }, // a shared host is not a match
  ],
});
assert.deepEqual(matchKnown(items, known).map((i) => i.key), ['uk-bright-dental', 'uk-bright-dental', 'uk-smile-one', 'uk-smile-one', 'uk-insta-a', 'uk-insta-b']);
console.log('outreach checks passed');
