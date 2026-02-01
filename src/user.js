/**
 * User management: register, login (get API key), get users, update password, delete user
 */

import { fetchApi } from './api.js';

// API key in memory only (not localStorage per requirements)
let apiKey = null;

export function getApiKey() {
  return apiKey;
}

export function setApiKey(key) {
  apiKey = key;
}

export async function registerUser(userEmail, password) {
  const { data, error } = await fetchApi('/User/register', {
    method: 'POST',
    body: JSON.stringify({ userEmail, password }),
  });
  if (error) return { success: false, message: error };
  return { success: true, message: 'Registration successful.', data };
}

export async function loginGetApiKey(email, password) {
  const params = new URLSearchParams({ UserEmail: email, Password: password });
  const { data, error } = await fetchApi(`/User/getusercode?${params}`);
  if (error) return { success: false, message: error };
  if (data != null && data !== '') {
    apiKey = data?.usercode ?? (typeof data === 'string' ? data : null);
    if (apiKey) return { success: true, apiKey };
  }
  return { success: false, message: 'Invalid credentials or empty response.' };
}

export async function getAllUsers() {
  const { data, error } = await fetchApi('/User');
  if (error) return { success: false, message: error, users: [] };
  const users = Array.isArray(data) ? data : (data ? [data] : []);
  return { success: true, users };
}

export async function updatePassword(newPassword) {
  if (!apiKey) return { success: false, message: 'Login first to get API key.' };
  // Body must be a string: "newPassword"
  const { data, error } = await fetchApi(`/User/${encodeURIComponent(apiKey)}`, {
    method: 'PUT',
    body: JSON.stringify(newPassword),
    headers: { 'Content-Type': 'application/json' },
  });
  if (error) return { success: false, message: error };
  return { success: true, message: 'Password updated.' };
}

export async function deleteUser() {
  if (!apiKey) return { success: false, message: 'Login first to get API key.' };
  const { error } = await fetchApi(`/User/${encodeURIComponent(apiKey)}`, { method: 'DELETE' });
  if (error) return { success: false, message: error };
  apiKey = null;
  return { success: true, message: 'User deleted.' };
}
