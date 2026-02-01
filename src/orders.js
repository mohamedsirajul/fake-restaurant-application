/**
 * Orders: make order, get all master orders, get order details, delete master, delete single order
 * All order endpoints require apiKey.
 */

import { fetchApi } from './api.js';
import { getApiKey } from './user.js';

function ensureApiKey() {
  const key = getApiKey();
  if (!key) return { ok: false, message: 'Please login to get API key first.' };
  return { ok: true, apiKey: key };
}

export async function makeOrder(restaurantId, menuDTO) {
  const check = ensureApiKey();
  if (!check.ok) return { success: false, message: check.message };
  const params = new URLSearchParams({ apikey: check.apiKey });
  const { data, error } = await fetchApi(`/Order/${restaurantId}/makeorder?${params}`, {
    method: 'POST',
    body: JSON.stringify({ menuDTO }),
  });
  if (error) return { success: false, message: error, order: null };
  return { success: true, order: data };
}

export async function getAllMasterOrders() {
  const check = ensureApiKey();
  if (!check.ok) return { success: false, message: check.message, list: [] };
  const params = new URLSearchParams({ apikey: check.apiKey });
  const { data, error } = await fetchApi(`/Order?${params}`);
  if (error) return { success: false, message: error, list: [] };
  const list = Array.isArray(data) ? data : (data ? [data] : []);
  return { success: true, list };
}

export async function getOrderDetails(masterId) {
  const check = ensureApiKey();
  if (!check.ok) return { success: false, message: check.message, details: null };
  const params = new URLSearchParams({ apikey: check.apiKey });
  const { data, error } = await fetchApi(`/Order/${masterId}?${params}`);
  if (error) return { success: false, message: error, details: null };
  return { success: true, details: data };
}

export async function deleteMasterOrder(masterId) {
  const check = ensureApiKey();
  if (!check.ok) return { success: false, message: check.message };
  const params = new URLSearchParams({ apikey: check.apiKey });
  const { error } = await fetchApi(`/Order/master/${masterId}?${params}`, { method: 'DELETE' });
  if (error) return { success: false, message: error };
  return { success: true, message: 'Master order deleted.' };
}

export async function deleteSingleOrder(orderId) {
  const check = ensureApiKey();
  if (!check.ok) return { success: false, message: check.message };
  const params = new URLSearchParams({ apikey: check.apiKey });
  const { error } = await fetchApi(`/Order/${orderId}?${params}`, { method: 'DELETE' });
  if (error) return { success: false, message: error };
  return { success: true, message: 'Order deleted.' };
}
