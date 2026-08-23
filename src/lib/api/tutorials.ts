import { apiRequest } from "@/lib/apiClient"

export interface Tutorial {
  uuid: string
  title: string
  slug: string
  content_type: "video" | "image" | "text"
  media_url: string | null
  body: string | null
  sort_order: number
  created_at: string | null
}

function listTutorials(): Promise<Tutorial[]> {
  return apiRequest<Tutorial[]>("/tutorials")
}

export const tutorialsApi = { listTutorials }
