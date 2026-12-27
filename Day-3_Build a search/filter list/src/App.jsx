
import { useState } from 'react';
import './App.css'

function App() {
  const [save,setSave]=useState([])
  const [seach,setSeach]=useState(false)

  const movies = [
  { id: 1, title: "The Dark Knight", genre: "Action", year: 2008 },
  { id: 2, title: "Avengers: Endgame", genre: "Action", year: 2019 },
  { id: 3, title: "John Wick", genre: "Action", year: 2014 },
  { id: 4, title: "Spider-Man: No Way Home", genre: "Action", year: 2021 },
  { id: 5, title: "The Hangover", genre: "Comedy", year: 2009 },
  { id: 6, title: "Superbad", genre: "Comedy", year: 2007 },
  { id: 7, title: "Home Alone", genre: "Comedy", year: 1990 },
  { id: 8, title: "The Mask", genre: "Comedy", year: 1994 },
  { id: 9, title: "Interstellar", genre: "Sci-Fi", year: 2014 },
  { id: 10, title: "Inception", genre: "Sci-Fi", year: 2010 },
  { id: 11, title: "The Matrix", genre: "Sci-Fi", year: 1999 },
  { id: 12, title: "Dune", genre: "Sci-Fi", year: 2021 },
  { id: 13, title: "The Conjuring", genre: "Horror", year: 2013 },
  { id: 14, title: "A Quiet Place", genre: "Horror", year: 2018 },
  { id: 15, title: "Get Out", genre: "Horror", year: 2017 },
  { id: 16, title: "Titanic", genre: "Romance", year: 1997 },
  { id: 17, title: "The Notebook", genre: "Romance", year: 2004 },
  { id: 18, title: "La La Land", genre: "Romance", year: 2016 },
  { id: 19, title: "Joker", genre: "Drama", year: 2019 },
  { id: 20, title: "The Shawshank Redemption", genre: "Drama", year: 1994 }
];
function change(e){

 const s =e.target.value.toLowerCase();
 const ar=movies.filter((e)=>{
  return e.title.toLocaleLowerCase().includes(s)
}
 )
  setSave(ar)
  setSeach(true)
}
  return (
    <>
<input onChange={change}/>
{seach? save.map((e)=>{
  return <p>{e.title}</p>
})
:
movies.map((e)=>{
  return <p>{e.title}</p>
})


}

    </>
  )
}

export default App
