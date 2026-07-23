import { apiRequest } from "@/lib/apiClient"

export interface TaskCategory {
  uuid: string
  name: string
  slug: string
  icon: string | null
  sort_order: number
}

function listTaskCategories(): Promise<TaskCategory[]> {
  return apiRequest<TaskCategory[]>("/task-categories")
}

export const taskCategoriesApi = { listTaskCategories }
