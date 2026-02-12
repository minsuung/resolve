import { gql } from 'graphql-request'

export const GET_PULL_REQUEST_WITH_THREADS = gql`
  query GetPullRequestWithThreads(
    $owner: String!
    $repo: String!
    $number: Int!
    $threadsFirst: Int = 100
  ) {
    repository(owner: $owner, name: $repo) {
      pullRequest(number: $number) {
        id
        number
        title
        state
        url
        author {
          login
          avatarUrl
        }
        reviewThreads(first: $threadsFirst) {
          totalCount
          nodes {
            id
            isResolved
            isOutdated
            path
            line
            resolvedBy {
              login
            }
            comments(first: 10) {
              nodes {
                id
                body
                author {
                  login
                  avatarUrl
                }
                createdAt
                updatedAt
              }
            }
          }
        }
      }
    }
  }
`

export const GET_REPOSITORY_PULL_REQUESTS = gql`
  query GetRepositoryPullRequests(
    $owner: String!
    $repo: String!
    $first: Int = 50
    $states: [PullRequestState!] = [OPEN]
  ) {
    repository(owner: $owner, name: $repo) {
      pullRequests(
        first: $first
        states: $states
        orderBy: { field: UPDATED_AT, direction: DESC }
      ) {
        nodes {
          id
          number
          title
          state
          url
          author {
            login
            avatarUrl
          }
          reviewThreads(first: 100) {
            totalCount
            nodes {
              id
              isResolved
            }
          }
        }
      }
    }
  }
`

export const GET_VIEWER_REPOSITORIES = gql`
  query GetViewerRepositories($first: Int = 50) {
    viewer {
      repositories(
        first: $first
        orderBy: { field: UPDATED_AT, direction: DESC }
        affiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          id
          name
          nameWithOwner
          description
          url
          isPrivate
          owner {
            login
            avatarUrl
          }
        }
      }
    }
  }
`
