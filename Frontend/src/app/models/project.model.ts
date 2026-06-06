export interface Project {
  id: number;
  name: string;
  description: string | null;
  ownerId: number;
}

export interface ProjectRequest {
  name: string;
  description?: string | null;
  ownerId: number;
}
