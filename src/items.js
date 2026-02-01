/**
 * Items: get all, search by name, sort by price
 */

import { fetchApi } from './api.js';

export async function getItems(itemName, sortByPrice) {
  const params = new URLSearchParams();
  if (itemName) params.set('ItemName', itemName);
  if (sortByPrice === 'asc' || sortByPrice === 'desc') params.set('sortbyprice', sortByPrice);
  const qs = params.toString();
  const path = qs ? `/Restaurant/items?${qs}` : '/Restaurant/items';
  const { data, error } = await fetchApi(path);
  if (error) return { success: false, message: error, list: [] };
  const list = Array.isArray(data) ? data : (data ? [data] : []);
  return { success: true, list };
}
