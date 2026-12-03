export const API_KEY = 'zgJDbIZVlwZnbWttdYxA1sycG5ZV7RfO';
const BASE = 'https://app.ticketmaster.com/discovery/v2';

export const COUNTRIES = [
  { code: '', name: 'All countries' },
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'Great Britain' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'UA', name: 'Ukraine' },
  // ... інші країни за потреби
];

export async function searchEvents({ keyword = '', countryCode = '', page = 0 } = {}) {
  const params = new URLSearchParams({
    apikey: API_KEY,
    size: '20',
    page: String(page),
    sort: 'relevance,desc',
  });
  if (keyword.trim()) params.set('keyword', keyword.trim());
  if (countryCode) params.set('countryCode', countryCode);

  const res = await fetch(`${BASE}/events.json?${params}`);
  if (!res.ok) throw new Error('Failed to fetch events');
  const data = await res.json();
  const events = data._embedded?.events ?? [];
  return {
    events: events.map(normalizeEvent),
    page: data.page?.number ?? 0,
    totalPages: data.page?.totalPages ?? 0,
  };
}

export async function getEventById(id) {
  const res = await fetch(`${BASE}/events/${id}.json?apikey=${API_KEY}`);
  if (!res.ok) throw new Error('Event not found');
  return normalizeEvent(await res.json());
}

export async function getEventsByAttraction(attractionId, excludeId) {
  if (!attractionId) return [];
  const params = new URLSearchParams({
    apikey: API_KEY, attractionId, size: '4', sort: 'date,asc'
  });
  const res = await fetch(`${BASE}/events.json?${params}`);
  if (!res.ok) return [];
  const data = await res.json();
  const list = (data._embedded?.events ?? []).map(normalizeEvent);
  return list.filter(e => e.id !== excludeId).slice(0, 3);
}

function normalizeEvent(raw) {
  const img = raw.images?.find(i => i.ratio === '3_2') || raw.images?.[0];
  const venue = raw._embedded?.venues?.[0];
  const attraction = raw._embedded?.attractions?.[0];
  const date = raw.dates?.start?.localDate;
  const time = raw.dates?.start?.localTime;

  return {
    id: raw.id,
    name: raw.name,
    image: img?.url || '',
    date: date ? new Date(`${date}T${time || '00:00:00'}`).toLocaleDateString('en-GB') : 'Date TBA',
    time: time || '',
    venue: venue?.name || 'Venue TBA',
    city: venue?.city?.name || '',
    country: venue?.country?.name || '',
    attractionId: attraction?.id || null,
    attractionName: attraction?.name || '',
    url: raw.url || '#',
    info: raw.info || raw.pleaseNote || 'No description available.',
    priceRanges: raw.priceRanges || []
  };
}