// The projects feature's API boundary. Only the hooks in useProjects.ts call
// this; screens and components never do. Changing an endpoint touches this
// file and nothing else.

import { request, type Page } from "../../api/client";
import { PAGE_SIZE } from "../../shared/utils/pagination";
import type { Project, ProjectQuery } from "./types";

export const projectsApi = {
  list: ({ offset, status, q }: ProjectQuery, signal?: AbortSignal) =>
    request<Page<Project>>("/projects", { query: { offset, limit: PAGE_SIZE, status, q }, signal }),

  archive: (id: string) => request<void>(`/projects/${encodeURIComponent(id)}/archive`, { method: "POST" }),
};
