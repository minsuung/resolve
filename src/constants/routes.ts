export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  CALLBACK: '/callback',
  DASHBOARD: '/dashboard',
  REPOS: '/repos',
  SETTINGS: '/settings',
} as const

export const getRepoRoute = (owner: string, repo: string) =>
  `/repos/${owner}/${repo}` as const

export const getPullsRoute = (owner: string, repo: string) =>
  `/repos/${owner}/${repo}/pulls` as const

export const getPullRoute = (owner: string, repo: string, number: number) =>
  `/repos/${owner}/${repo}/pulls/${number}` as const
