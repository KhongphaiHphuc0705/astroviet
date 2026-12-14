import { useMutation, useQueryClient } from "@tanstack/react-query";

import { ApiError } from "@shared/api/client";
import { useAuthStore } from "@shared/stores/authStore";

import { createNatalChart } from "../api/createNatalChart";
import type { ChartResponse, HouseSystem } from "../api/types";

import { chartKeys } from "./query-keys";

interface CreateNatalChartVariables {
  profileId: string;
  houseSystem: HouseSystem;
}

export function useCreateNatalChartMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    ChartResponse,
    ApiError,
    CreateNatalChartVariables,
    string | undefined
  >({
    mutationFn: ({ profileId, houseSystem }) =>
      createNatalChart(profileId, houseSystem),
    onMutate: () => useAuthStore.getState().user?.id,
    onSuccess: (data, _variables, userId) => {
      if (userId !== useAuthStore.getState().user?.id) return;
      queryClient.setQueryData(chartKeys.detail(data.id), data);
      queryClient.invalidateQueries({ queryKey: chartKeys.lists() });
    },
  });
}
