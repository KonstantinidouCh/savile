// TanStack Query hooks for projects. Screens read data only through these.
// A mutation invalidates what it changed, so no screen has to remember to
// refetch.

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { projectsApi } from "./projectsApi";
import type { ProjectQuery } from "./types";

const projectKeys = {
  all: ["projects"] as const,
  list: (query: ProjectQuery) => [...projectKeys.all, "list", query] as const,
};

export function useProjects(query: ProjectQuery) {
  return useQuery({
    queryKey: projectKeys.list(query),
    queryFn: ({ signal }) => projectsApi.list(query, signal),
    // Keep the current page on screen while the next one loads.
    placeholderData: keepPreviousData,
  });
}

export function useArchiveProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectsApi.archive,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: projectKeys.all }),
  });
}
