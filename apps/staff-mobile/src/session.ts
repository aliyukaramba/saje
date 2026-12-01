import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

const SESSION_KEY = "saje_staff_session";

/**
 * Reads the staff token from encrypted device storage.
 * A one-time migration keeps existing signed-in staff sessions after upgrade.
 */
export async function getStaffSessionToken(): Promise<string | null> {
  const secureToken = await SecureStore.getItemAsync(SESSION_KEY);
  if (secureToken) return secureToken;

  const legacyToken = await AsyncStorage.getItem(SESSION_KEY);
  if (!legacyToken) return null;

  await SecureStore.setItemAsync(SESSION_KEY, legacyToken);
  await AsyncStorage.removeItem(SESSION_KEY);
  return legacyToken;
}

export async function saveStaffSessionToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(SESSION_KEY, token);
  await AsyncStorage.removeItem(SESSION_KEY);
}

export async function clearStaffSessionToken(): Promise<void> {
  await SecureStore.deleteItemAsync(SESSION_KEY);
  await AsyncStorage.removeItem(SESSION_KEY);
}
