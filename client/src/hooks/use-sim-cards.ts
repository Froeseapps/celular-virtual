import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type CreateSimCardRequest } from "@shared/routes";

export function useSimCards() {
  return useQuery({
    queryKey: [api.simCards.list.path],
    queryFn: async () => {
      const res = await fetch(api.simCards.list.path);
      if (!res.ok) throw new Error("Failed to fetch SIM cards");
      return api.simCards.list.responses[200].parse(await res.json());
    },
  });
}

export function useSimCard(id: number) {
  return useQuery({
    queryKey: [api.simCards.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.simCards.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch SIM card");
      return api.simCards.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateSimCard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateSimCardRequest) => {
      const validated = api.simCards.create.input.parse(data);
      const res = await fetch(api.simCards.create.path, {
        method: api.simCards.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      if (!res.ok) throw new Error("Failed to create SIM card");
      return api.simCards.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.simCards.list.path] });
    },
  });
}

export function useDeleteSimCard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.simCards.delete.path, { id });
      const res = await fetch(url, { method: api.simCards.delete.method });
      if (!res.ok) throw new Error("Failed to delete SIM card");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.simCards.list.path] });
    },
  });
}
