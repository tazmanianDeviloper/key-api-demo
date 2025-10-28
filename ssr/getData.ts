"use server"
const API_KEY=process.env.API_KEY;

export default async function getData(){
    const res= await fetch(`https://api.bigbookapi.com/search-books?api-key=${API_KEY}&query=books+about+wizards`);

    if (!res.ok) {
        throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
    }

    return await res.json();

}



