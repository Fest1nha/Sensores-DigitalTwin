import axios, { AxiosResponse } from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const DEFAULT_BASE = "http://localhost:8080/api";
const STORAGE_KEY = "API_BASE_URL";

async function getBaseUrl(): Promise<string> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    return saved ?? DEFAULT_BASE;
  } catch (err) {
    console.warn("Erro lendo baseURL do AsyncStorage:", err);
    return DEFAULT_BASE;
  }
}

async function createClient() {
  const baseURL = await getBaseUrl();
  return axios.create({
    baseURL,
    timeout: 8000,
  });
}

export async function apiGet<T = any>(path: string): Promise<AxiosResponse<T>> {
  const client = await createClient();
  return client.get<T>(path);
}

export async function apiPost<T = any>(
  path: string,
  data?: any
): Promise<AxiosResponse<T>> {
  const client = await createClient();
  return client.post<T>(path, data);
}

export async function setBaseUrl(url: string) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, url);
  } catch (err) {
    console.warn("Erro salvando baseURL:", err);
  }
}

export async function getSavedBaseUrl(): Promise<string> {
  return getBaseUrl();
}

export default function api() {}
