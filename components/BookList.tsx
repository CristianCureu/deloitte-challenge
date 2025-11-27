"use client";

import { useState } from "react";
import Book, { BookProps } from "./Book";

const initialBooks: BookProps[] = [
  {
    id: "1",
    title: "The Great Gatsby",
    description:
      "A classic American novel set in the Jazz Age that explores themes of wealth, love, and the American Dream. Follow Jay Gatsby's pursuit of his lost love Daisy Buchanan in this tale of excess and tragedy.",
    imageUrl:
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
  },
  {
    id: "2",
    title: "To Kill a Mockingbird",
    description:
      "Harper Lee's Pulitzer Prize-winning novel about racial injustice and childhood innocence in the American South. Through the eyes of Scout Finch, witness her father Atticus defend a Black man falsely accused of a crime.",
    imageUrl:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
  },
  {
    id: "3",
    title: "1984",
    description:
      "George Orwell's dystopian masterpiece about a totalitarian society under constant surveillance. A chilling exploration of government control, propaganda, and the loss of individual freedom.",
    imageUrl:
      "https://images.unsplash.com/photo-1495640452828-3df6795cf69b?w=400&h=600&fit=crop",
  },
  {
    id: "4",
    title: "Pride and Prejudice",
    description:
      "Jane Austen's beloved romantic novel following Elizabeth Bennet as she navigates issues of manners, morality, and marriage in Georgian England. A timeless story of love overcoming pride and prejudice.",
  },
  {
    id: "5",
    title: "The Catcher in the Rye",
    imageUrl:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
  },
];

export default function BookList() {
  const [books, setBooks] = useState<BookProps[]>(initialBooks);

  const addNewBook = () => {
    const bookNumber = books.length + 1;

    const newBook: BookProps = {
      id: `${Date.now()}`,
      title: `New Book ${bookNumber}`,
      description: `This is the description for book number ${bookNumber}. It was automatically generated when you clicked the "Add New Book" button.`,
      imageUrl:
        bookNumber % 2 === 0
          ? `https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop`
          : undefined,
    };

    setBooks((prevBooks) => [...prevBooks, newBook]);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Book Collection</h1>
        <button
          onClick={addNewBook}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Add a new book to the collection"
        >
          Add New Book
        </button>
        <p className="mt-2 text-sm text-gray-600" aria-live="polite">
          Total books: {books.length}
        </p>
      </div>

      <div className="space-y-4" role="list" aria-label="List of books">
        {books.map((book) => (
          <div key={book.id} role="listitem">
            <Book {...book} />
          </div>
        ))}
      </div>
    </div>
  );
}
