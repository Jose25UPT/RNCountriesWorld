const BASE_URL = 'https://restcountries.com/v3.1';

/**
 * @param {Response} response
 * @returns {Promise<any>}
 */
async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export const countriesApi = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/all?fields=name,cca3,capital,region,subregion,population,flags,currencies,languages,timezones`);
    return handleResponse(res);
  },

  searchByName: async (query) => {
    const res = await fetch(`${BASE_URL}/name/${encodeURIComponent(query)}?fullText=false&fields=name,cca3,capital,region,subregion,population,flags,currencies,languages,timezones`);
    return handleResponse(res);
  },

  getByCode: async (code) => {
    const res = await fetch(`${BASE_URL}/alpha/${code}?fields=name,cca3,capital,region,subregion,population,flags,currencies,languages,timezones`);
    return handleResponse(res);
  },
};