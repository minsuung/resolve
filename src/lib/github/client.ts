import { GraphQLClient } from 'graphql-request'

const GITHUB_GRAPHQL_API = 'https://api.github.com/graphql'

export function createGitHubGraphQLClient(accessToken: string) {
  return new GraphQLClient(GITHUB_GRAPHQL_API, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
}

export type GitHubGraphQLClient = ReturnType<typeof createGitHubGraphQLClient>
