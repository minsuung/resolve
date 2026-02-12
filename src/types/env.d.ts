declare namespace NodeJS {
  interface ProcessEnv {
    // App
    NEXT_PUBLIC_APP_URL: string
    NEXT_PUBLIC_APP_NAME: string

    // GitHub OAuth
    GITHUB_CLIENT_ID: string
    GITHUB_CLIENT_SECRET: string

    // NextAuth
    NEXTAUTH_SECRET: string
    NEXTAUTH_URL: string

    // Feature Flags
    NEXT_PUBLIC_ENABLE_ANALYTICS?: string
  }
}
