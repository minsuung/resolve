import { gql } from 'graphql-request'

export const RESOLVE_REVIEW_THREAD = gql`
  mutation ResolveReviewThread($threadId: ID!) {
    resolveReviewThread(input: { threadId: $threadId }) {
      thread {
        id
        isResolved
        resolvedBy {
          login
        }
      }
    }
  }
`

export const UNRESOLVE_REVIEW_THREAD = gql`
  mutation UnresolveReviewThread($threadId: ID!) {
    unresolveReviewThread(input: { threadId: $threadId }) {
      thread {
        id
        isResolved
      }
    }
  }
`
