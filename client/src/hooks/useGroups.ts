import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { groupsApi, Group, CreateGroupRequest, UpdateGroupRequest } from "@/api/groups";

const CACHE_KEY = "groups_cache";
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const useGroups = () => {
  const queryClient = useQueryClient();

  // Try to load from localStorage first
  const getCachedGroups = () => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_DURATION) {
          return data;
        }
      }
    } catch (e) {
      console.error("Error loading cache:", e);
    }
    return null;
  };

  const { data: groups = [], isLoading, error } = useQuery({
    queryKey: ["groups"],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simular delay de 1s
      return groupsApi.getAll();
    },
    initialData: getCachedGroups() || undefined,
    staleTime: CACHE_DURATION,
    gcTime: CACHE_DURATION * 2,
  });

  // Save to localStorage whenever groups change
  useEffect(() => {
    if (groups.length > 0) {
      try {
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            data: groups,
            timestamp: Date.now(),
          })
        );
      } catch (e) {
        console.error("Error saving cache:", e);
      }
    }
  }, [groups]);

  const createMutation = useMutation({
    mutationFn: (data: CreateGroupRequest) => groupsApi.create(data),
    onSuccess: (newGroup) => {
      // Optimistic update
      queryClient.setQueryData(["groups"], (old: Group[] = []) => [...old, newGroup]);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateGroupRequest }) =>
      groupsApi.update(id, data),
    onSuccess: (updatedGroup) => {
      // Optimistic update
      queryClient.setQueryData(["groups"], (old: Group[] = []) =>
        old.map((g) => (g.id === updatedGroup.id ? updatedGroup : g))
      );
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => groupsApi.delete(id),
    onSuccess: (_, id) => {
      // Optimistic update
      queryClient.setQueryData(["groups"], (old: Group[] = []) =>
        old.filter((g) => g.id !== id)
      );
    },
  });

  return {
    groups,
    isLoading,
    error,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    delete: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};

export const useGroupById = (id: string) => {
  const { data: group, isLoading, error } = useQuery({
    queryKey: ["groups", id],
    queryFn: () => groupsApi.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });

  return { group, isLoading, error };
};
