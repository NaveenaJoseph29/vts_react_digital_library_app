import React from 'react'
import BookCard from './BookCard';

    function BookList({ books }) {
        return (
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px" }}>
                {
                    books.map((book) => (
                        <BookCard
                            key={book.id}
                            title={book.title}
                            author={book.author}
                            genre={book.author}
                            isAvailable={book.isAvailable} 
                        />
                    ))
                }
            </div>
        )
    }

export default BookList;
