// Domain and API types for the projects feature. Every response the service
// returns is typed here; components never see an untyped payload.

export interface Project {
  id: string;
  name: string;
  owner: string;
  status: string;
  updatedAt: string;
}

export interface ProjectQuery {
  offset: number;
  status?: string;
  q?: string;
}
