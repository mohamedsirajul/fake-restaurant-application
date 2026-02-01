/**
 * Restaurants and menu: list, filter, get by ID, add (mock), menu, sort menu, add item (mock)
 */

import { fetchApi } from './api.js';

export async function getAllRestaurants() {
  const { data, error } = await fetchApi('/Restaurant');
  if (error) return { success: false, message: error, list: [] };
  const list = Array.isArray(data) ? data : (data ? [data] : []);
  return { success: true, list };
}

export async function getRestaurantsByCategory(category) {
  const params = new URLSearchParams({ category });
  const { data, error } = await fetchApi(`/Restaurant?${params}`);
  if (error) return { success: false, message: error, list: [] };
  const list = Array.isArray(data) ? data : (data ? [data] : []);
  return { success: true, list };
}

export async function getRestaurantsByAddressAndName(address, name) {
  const params = new URLSearchParams();
  if (address) params.set('address', address);
  if (name) params.set('name', name);
  const { data, error } = await fetchApi(`/Restaurant?${params}`);
  if (error) return { success: false, message: error, list: [] };
  const list = Array.isArray(data) ? data : (data ? [data] : []);
  return { success: true, list };
}

export async function getRestaurantById(id) {
  if (!id) return { success: false, message: 'ID required', restaurant: null };
  const { data, error } = await fetchApi(`/Restaurant/${id}`);
  if (error) return { success: false, message: error, restaurant: null };
  return { success: true, restaurant: data };
}

export async function addRestaurantMock(payload) {
  const body = {
    restaurantName: payload.restaurantName ?? payload.name,
    address: payload.address,
    type: payload.type ?? '',
    parkingLot: Boolean(payload.parkingLot ?? payload.parking),
  };
  const { data, error } = await fetchApi('/Restaurant', {
    method: 'POST',
    body: JSON.stringify(body),
  });
  if (error) return { success: false, message: error, response: null };
  return { success: true, response: data };
}

export async function getRestaurantMenu(restaurantId, sortByPrice) {
  if (!restaurantId) return { success: false, message: 'Restaurant ID required', items: [] };
  let path = `/Restaurant/${restaurantId}/menu`;
  if (sortByPrice === 'asc' || sortByPrice === 'desc') {
    path += `?sortbyprice=${sortByPrice}`;
  }
  const { data, error } = await fetchApi(path);
  if (error) return { success: false, message: error, items: [] };
  const items = Array.isArray(data) ? data : (data ? [data] : []);
  return { success: true, items };
}

export async function addItemToMenuMock(restaurantId, itemPayload) {
  const body = {
    itemName: itemPayload.itemName ?? itemPayload.name,
    itemDescription: itemPayload.itemDescription ?? itemPayload.description ?? '',
    itemPrice: itemPayload.itemPrice ?? itemPayload.price ?? 0,
    imageUrl: itemPayload.imageUrl ?? itemPayload.image ?? '',
  };
  const { data, error } = await fetchApi(`/Restaurant/${restaurantId}/additem`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  if (error) return { success: false, message: error, response: null };
  return { success: true, response: data };
}
