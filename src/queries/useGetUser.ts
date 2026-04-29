import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/github";

export function useGithubUser(login: string) {
    const {data, isLoading, error} = useQuery({
        queryKey: ['user', login],
        queryFn: () => getUser(login),
        enabled: !!login,
        staleTime: 60_000
    })

    return {
        data,
        isLoading,
        error
    }
}