import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type SimulateMessageRequest } from "@shared/routes";

export function useMessages(simCardId: number) {
  return useQuery({
    queryKey: [api.messages.list.path, simCardId],
    queryFn: async () => {
      if (!simCardId) return [];
      const url = buildUrl(api.messages.list.path, { id: simCardId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch messages");
      return api.messages.list.responses[200].parse(await res.json());
    },
    enabled: !!simCardId,
    refetchInterval: 5000, // Poll for new messages every 5s
  });
}

export function useSimulateMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: SimulateMessageRequest) => {
      const validated = api.messages.simulate.input.parse(data);
      const res = await fetch(api.messages.simulate.path, {
        method: api.messages.simulate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      if (!res.ok) throw new Error("Failed to simulate message");
      return api.messages.simulate.responses[201].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: [api.messages.list.path, variables.simCardId] 
      });
    },
  });
}

export function useMarkMessageRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ messageId, simCardId }: { messageId: number, simCardId: number }) => {
      const url = buildUrl(api.messages.markRead.path, { id: messageId });
      const res = await fetch(url, { method: api.messages.markRead.method });
      if (!res.ok) throw new Error("Failed to mark message as read");
      return api.messages.markRead.responses[200].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: [api.messages.list.path, variables.simCardId]
      });
    },
  });
}
