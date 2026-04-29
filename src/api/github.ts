import type { Repo, SearchResult, User } from "../types/github";
import axiosInstance from "./axiosInstance";

export async function getUser(login: string): Promise<User> {
    const { data } = await axiosInstance.get(`/users/${login}`)
    return data
}

export async function searchUsers(query: string): Promise<SearchResult> {
    const { data } = await axiosInstance.get(`/search/users?q=${query}`)
    return data
}

export async function getRepos(login: string, count: number = 100): Promise<Repo[]> {
    const { data } = await axiosInstance.get(`/users/${login}/repos?per_page=${count}`)
    return data
}