
import getData from "@/ssr/getData";
import {BookTypes} from "@/types/BookTypes";
import Image from "next/image";

export default async function Home() {

    const data=await getData();
    const books=Array.isArray(data.books)?data.books.flat():[];

    return (
        <>
            {
                books.map((book:BookTypes)=>
                    <div key={book.id}>
                        <h2>{book.title}</h2>
                        <img src={book.image} alt={book.title}/>
                    </div>
                )
            }
        </>
    );
}
