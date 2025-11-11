import './App.css'
import BookList from './BookList'

function App() {
  const books =[
    {id:1,title:"The Great Gatsby",author:"F.Scott Fitzgerald", genre:"classic",isAvailable:true},
    { id: 2, title: "Atomic Habits", author: "James Clear", genre: "Self-Help", isAvailable: false },
    { id: 3, title: "1984", author: "George Orwell", genre: "Dystopian", isAvailable: true },
  ]
  return (
    <div>
      <h1>Digital Library</h1>
      <BookList books={books} />
    </div>
  )
}

export default App
