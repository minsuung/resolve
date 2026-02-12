export interface GitHubUser {
  login: string
  avatarUrl: string
}

export interface ReviewComment {
  id: string
  body: string
  author: GitHubUser | null
  createdAt: string
  updatedAt: string
}

export interface ReviewThread {
  id: string
  isResolved: boolean
  isOutdated: boolean
  path: string | null
  line: number | null
  resolvedBy: GitHubUser | null
  comments: {
    nodes: ReviewComment[]
  }
}

export interface PullRequest {
  id: string
  number: number
  title: string
  state: 'OPEN' | 'CLOSED' | 'MERGED'
  url: string
  author: GitHubUser | null
  reviewThreads: {
    totalCount: number
    nodes: ReviewThread[]
  }
}

export interface Repository {
  id: string
  name: string
  nameWithOwner: string
  description: string | null
  url: string
  isPrivate: boolean
  owner: GitHubUser
}

export interface PullRequestWithUnresolvedCount extends PullRequest {
  unresolvedCount: number
}
