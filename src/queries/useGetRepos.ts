import { useQuery } from "@tanstack/react-query";
import { getRepos } from "../api/github";

export function useGetRepos(login: string) {
    const {data, isLoading, error} = useQuery({
        queryKey: ['repos', login],
        queryFn: () => getRepos(login),
        enabled: !!login,
        staleTime: 60_000
    })

    return {
        data,
        isLoading,
        error
    }
}