import { QueryClient } from "@tanstack/react-query";

// Un client neuf à chaque rendu : partagé, il servirait à un test les données
// chargées par le précédent.
export const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      mutations: { retry: false },
      queries: {
        retry: false,
        staleTime: 0,
        gcTime: 0,
      },
    },
  });
