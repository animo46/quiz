// The World tab's rivers, ranges and lakes games: every one in the regions' games, once, plus any that no
// region's map reaches.

import { REGIONS } from '../data.js';

/**
 * `lists` is one topic's lists by region id, `extra` the ones only the World tab has. Two places can share a
 * code or a name (the Red River in North America and in Asia, the two Sierra Nevadas). The World list tells them
 * apart: a shared code gets its region added, and a shared name gets its region as the small print on the results.
 */
export function worldList(lists, extra = []) {
  const all = [...REGIONS.flatMap(r => (lists[r.id] || []).map(item => ({ item, region: r }))), ...extra.map(item => ({ item }))];
  const shared = (key, value) => all.filter(({ item }) => item[key] === value).length > 1;
  return all.map(({ item, region }) => ({
    ...item,
    ...(region && shared('code', item.code) && { code: `${item.code}-${region.id}` }),
    ...(region && shared('name', item.name) && { detail: region.title }),
  }));
}
