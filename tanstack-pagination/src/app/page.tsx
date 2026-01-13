'use client'
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';

// The Fetch Function
const fetchCharacters = async (page: number, name: string = ''): Promise<any> => {
  const res = await fetch(`https://rickandmortyapi.com/api/character?page=${page}&name=${name}`);
  if (!res.ok) throw new Error('Failed to fetch data');
  return res.json();
};

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read 'page' and 'name' from url 
  const page = parseInt(searchParams.get('page') || '1');
  const search = searchParams.get('name') || '';

  // TanStack Query Logic
  const { data, isLoading, isError, isPlaceholderData } = useQuery({
    queryKey: ['characters', page, search], // Refetches when page or search changes
    queryFn: () => fetchCharacters(page, search),
    placeholderData: keepPreviousData, // Keeps old data on screen while loading new page
  });

  // update the URL
  const updateURL = (newPage: number, newSearch: string) => {
    const params = new URLSearchParams();
    params.set('page', newPage.toString());
    if (newSearch) params.set('name', newSearch);
    router.push(`?${params.toString()}`);
  };

  if (isLoading) return <div className="p-10 text-center font-bold">Loading...</div>;
  if (isError) return <div className="p-10 text-red-500 text-center">Error fetching data.</div>;

  return (
    <main className="p-4 md:p-10 max-w-4xl mx-auto min-h-screen bg-gray-50">
      <h1 className="text-3xl text-center font-bold mb-6 text-gray-800">Rick & Morty Characters</h1>

      {/* Search Bar */}
      <div className="flex justify-center">
  <input
    type="text"
    placeholder="Search characters by name..."
    className="w-full max-w-sm p-3 mb-8 border border-gray-300 rounded-xl shadow-sm text-black text-center outline-none focus:ring-2 focus:ring-blue-500 transition-all"
    defaultValue={search}
    onChange={(e) => updateURL(1, e.target.value)}
  />
</div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-4 border-b">ID</th>
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Species</th>
              <th className="p-4 border-b">Status</th>
            </tr>
          </thead>
          <tbody className="text-gray-600">
            {data?.results?.map((char: any) => (
              <tr key={char.id} className="hover:bg-gray-50 border-b last:border-0">
                <td className="p-4">{char.id}</td>
                <td className="p-4 font-semibold text-blue-600">{char.name}</td>
                <td className="p-4">{char.species}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    char.status === 'Alive' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {char.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center mt-8">
        <button
          onClick={() => updateURL(page - 1, search)}
          disabled={page === 1 || isPlaceholderData}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-300 transition-colors"
        >
          Prev
        </button>

        <span className="font-semibold text-gray-700">
          Page {page} of {data?.info?.pages || 1}
        </span>

        <button
          onClick={() => updateURL(page + 1, search)}
          disabled={!data?.info?.next || isPlaceholderData}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-300 transition-colors"
        >
          Next
        </button>
      </div>
    </main>
  );
}