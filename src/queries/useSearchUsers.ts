import { useQuery } from "@tanstack/react-query";
import { searchUsers } from "../api/github";

export function useSearchUsers(query: string) {
    const { data, isLoading, error } = useQuery({
        queryKey: ['users', query],
        queryFn: () => searchUsers(query),
        enabled: query.length > 1,
        staleTime: 60_000
    })

    return {
        data,
        isLoading,
        error
    }
}

