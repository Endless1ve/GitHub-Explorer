export interface User {
    id: number
    login: string
    avatar_url: string
    html_url: string
    name: string | null
    bio: string | null
    public_repos: number
    followers: number
    following: number
}

export interface Repo {
    id: number
    name: string
    description: string | null
    html_url: string
    stargazers_count: number
    language: string | null
    updated_at: string
}

export interface SearchResult {
    total_count: number
    items: User[]
}