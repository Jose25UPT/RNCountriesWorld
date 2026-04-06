import { useQuery } from '@tanstack/react-query';
import { countriesApi } from '../api/countries';
import { useDebounce } from './useDebounce';

export const QUERY_KEYS = {
  countries: ['countries'],
  search: (q) => ['countries', 'search', q],
  detail: (code) => ['countries', 'detail', code],
};

export function useAllCountries() {
  return useQuery({
    queryKey: QUERY_KEYS.countries,
    queryFn: countriesApi.getAll,
    staleTime: 1000 * 60 * 30, // 30 min
    retry: 1,
  });
}

export function useSearchCountries(query) {
  const debouncedQuery = useDebounce(query, 400);
  return useQuery({
    queryKey: QUERY_KEYS.search(debouncedQuery),
    queryFn: () => countriesApi.searchByName(debouncedQuery),
    enabled: debouncedQuery.length > 2,
    staleTime: 1000 * 60 * 10,
    retry: false,
  });
}

export function useCountryDetail(code) {
  return useQuery({
    queryKey: QUERY_KEYS.detail(code),
    queryFn: () => countriesApi.getByCode(code),
    enabled: !!code,
  });
}