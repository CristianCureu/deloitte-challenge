import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Book from '../Book';

describe('Book Component', () => {
  const mockProps = {
    id: '1',
    title: 'Test Book Title',
    description: 'This is a test description for the book.',
    imageUrl: 'https://example.com/book-cover.jpg',
  };

  it('renders book title correctly', () => {
    render(<Book {...mockProps} />);
    expect(screen.getByText('Test Book Title')).toBeInTheDocument();
  });

  it('hides description by default', () => {
    render(<Book {...mockProps} />);
    const description = screen.getByText(mockProps.description);
    expect(description).toHaveClass('opacity-0');
  });

  it('toggles description visibility when button is clicked', async () => {
    const user = userEvent.setup();
    render(<Book {...mockProps} />);

    const toggleButton = screen.getByRole('button', { name: /show description/i });
    expect(toggleButton).toBeInTheDocument();

    await user.click(toggleButton);
    expect(screen.getByRole('button', { name: /hide description/i })).toBeInTheDocument();

    const description = screen.getByText(mockProps.description);
    expect(description).toHaveClass('opacity-100');

    await user.click(screen.getByRole('button', { name: /hide description/i }));
    expect(screen.getByRole('button', { name: /show description/i })).toBeInTheDocument();
  });

  it('displays placeholder when no image URL is provided', () => {
    const propsWithoutImage = { ...mockProps, imageUrl: undefined };
    render(<Book {...propsWithoutImage} />);
    expect(screen.getByText('No image available')).toBeInTheDocument();
  });

  it('displays message when no description is provided', () => {
    const propsWithoutDescription = { ...mockProps, description: undefined };
    render(<Book {...propsWithoutDescription} />);
    expect(screen.getByText('No description available')).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    render(<Book {...mockProps} />);

    const article = screen.getByRole('article');
    expect(article).toBeInTheDocument();

    const toggleButton = screen.getByRole('button', { name: /show description/i });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Test Book Title');
  });

  it('updates aria-expanded attribute when toggling description', async () => {
    const user = userEvent.setup();
    render(<Book {...mockProps} />);

    const toggleButton = screen.getByRole('button', { name: /show description/i });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggleButton);
    const hideButton = screen.getByRole('button', { name: /hide description/i });
    expect(hideButton).toHaveAttribute('aria-expanded', 'true');
  });
});
