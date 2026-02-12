export const APP_CONFIG = {
  name: 'Resolve',
  description: 'Track unresolved conversations in GitHub Pull Requests',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
} as const

export const GITHUB_CONFIG = {
  graphqlEndpoint: 'https://api.github.com/graphql',
  restEndpoint: 'https://api.github.com',
} as const

export const QUERY_KEYS = {
  repositories: ['repositories'] as const,
  pullRequests: (owner: string, repo: string) =>
    ['pullRequests', owner, repo] as const,
  pullRequest: (owner: string, repo: string, number: number) =>
    ['pullRequest', owner, repo, number] as const,
  conversations: (owner: string, repo: string, number: number) =>
    ['conversations', owner, repo, number] as const,
} as const
