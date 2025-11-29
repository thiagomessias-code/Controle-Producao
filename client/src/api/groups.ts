import { supabaseClient } from "./supabaseClient";

export interface Group {
  id: string;
  name: string;
  species: string;
  quantity: number;
  birthDate: string;
  location: string;
  status: "active" | "inactive" | "sold";
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGroupRequest {
  name: string;
  species: string;
  quantity: number;
  birthDate: string;
  location: string;
  notes?: string;
}

export interface UpdateGroupRequest extends Partial<CreateGroupRequest> {
  status?: "active" | "inactive" | "sold";
}

export const groupsApi = {
  getAll: async (): Promise<Group[]> => {
    return supabaseClient.get("/groups");
  },

  getById: async (id: string): Promise<Group> => {
    return supabaseClient.get(`/groups/${id}`);
  },

  create: async (data: CreateGroupRequest): Promise<Group> => {
    return supabaseClient.post("/groups", data);
  },

  update: async (id: string, data: UpdateGroupRequest): Promise<Group> => {
    return supabaseClient.put(`/groups/${id}`, data);
  },

  delete: async (id: string): Promise<void> => {
    return supabaseClient.delete(`/groups/${id}`);
  },

  generateQRCode: async (groupId: string): Promise<string> => {
    const response = await supabaseClient.get<{ qrCode: string }>(
      `/groups/${groupId}/qrcode`
    );
    return response.qrCode;
  },
};
