import { z } from 'zod';
import { insertSimCardSchema, insertMessageSchema, simCards, messages } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  simCards: {
    list: {
      method: 'GET' as const,
      path: '/api/sim-cards' as const,
      responses: {
        200: z.array(z.custom<typeof simCards.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/sim-cards' as const,
      input: z.object({
        country: z.string(),
      }),
      responses: {
        201: z.custom<typeof simCards.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/sim-cards/:id' as const,
      responses: {
        200: z.custom<typeof simCards.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/sim-cards/:id' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    }
  },
  messages: {
    list: {
      method: 'GET' as const,
      path: '/api/sim-cards/:id/messages' as const,
      responses: {
        200: z.array(z.custom<typeof messages.$inferSelect>()),
        404: errorSchemas.notFound,
      },
    },
    simulate: {
      method: 'POST' as const,
      path: '/api/messages/simulate' as const,
      input: z.object({
        simCardId: z.number(),
        sender: z.string(),
        content: z.string(),
      }),
      responses: {
        201: z.custom<typeof messages.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    markRead: {
      method: 'PATCH' as const,
      path: '/api/messages/:id/read' as const,
      responses: {
        200: z.custom<typeof messages.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
