const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export async function fetchImages(page = 1, perPage = 20, query = "nature") {
  const url = `https://api.unsplash.com/search/photos?page=${page}&per_page=${perPage}&query=${query}&client_id=${accessKey}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error("Failed to fetch images from Unsplash API");
  }

  const data = await response.json();
  return data.results;
}
