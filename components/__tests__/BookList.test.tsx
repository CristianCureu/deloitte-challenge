import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookList from '../BookList';

describe('BookList Component', () => {
  it('renders the book collection heading', () => {
    render(<BookList />);
    expect(screen.getByText('Book Collection')).toBeInTheDocument();
  });

  it('renders initial books', () => {
    render(<BookList />);
    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    expect(screen.getByText('To Kill a Mockingbird')).toBeInTheDocument();
    expect(screen.getByText('1984')).toBeInTheDocument();
  });

  it('displays the correct initial book count', () => {
    render(<BookList />);
    expect(screen.getByText('Total books: 5')).toBeInTheDocument();
  });

  it('adds a new book when "Add New Book" button is clicked', async () => {
    const user = userEvent.setup();
    render(<BookList />);

    const addButton = screen.getByRole('button', { name: /add a new book to the collection/i });
    expect(addButton).toBeInTheDocument();

    await user.click(addButton);

    expect(screen.getByText('Total books: 6')).toBeInTheDocument();
    expect(screen.getByText('New Book 6')).toBeInTheDocument();
  });

  it('adds multiple books sequentially', async () => {
    const user = userEvent.setup();
    render(<BookList />);

    const addButton = screen.getByRole('button', { name: /add a new book to the collection/i });

    await user.click(addButton);
    expect(screen.getByText('Total books: 6')).toBeInTheDocument();

    await user.click(addButton);
    expect(screen.getByText('Total books: 7')).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    render(<BookList />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Book Collection');

    const list = screen.getByRole('list', { name: /list of books/i });
    expect(list).toBeInTheDocument();

    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(5);
  });

  it('announces book count changes to screen readers', () => {
    render(<BookList />);
    const bookCount = screen.getByText(/total books:/i);
    expect(bookCount).toHaveAttribute('aria-live', 'polite');
  });
});
