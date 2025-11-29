import axios, { AxiosInstance } from "axios";

// Mock Supabase client - em produção, integre com Supabase real
class SupabaseClient {
  private client: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = import.meta.env.VITE_SUPABASE_URL || "http://localhost:3000/api";
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.getToken()}`,
      },
    });
  }

  private getToken(): string {
    return localStorage.getItem("auth_token") || "";
  }

  setToken(token: string): void {
    localStorage.setItem("auth_token", token);
    this.client.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  clearToken(): void {
    localStorage.removeItem("auth_token");
    delete this.client.defaults.headers.common["Authorization"];
  }

  async get<T>(url: string): Promise<T> {
    const response = await this.client.get<T>(url);
    return response.data;
  }

  async post<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.client.post<T>(url, data);
    return response.data;
  }

  async put<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.client.put<T>(url, data);
    return response.data;
  }

  async patch<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.client.patch<T>(url, data);
    return response.data;
  }

  async delete<T>(url: string): Promise<T> {
    const response = await this.client.delete<T>(url);
    return response.data;
  }
}

export const supabaseClient = new SupabaseClient();
export default supabaseClient;
