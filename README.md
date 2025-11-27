# Book List Component

A reusable React book list component built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Display books with title, description, and optional image
- Toggle description visibility with smooth animations
- Add new books dynamically
- Graceful error handling for missing data and invalid images
- Comprehensive test coverage

## Getting Started

Install dependencies and run the dev server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Testing

Run the test suite:

```bash
pnpm test
```

## Project Structure

- `components/Book.tsx` - Individual book component with toggle functionality
- `components/BookList.tsx` - Container component managing the book collection
- `components/__tests__/` - Jest tests for both components
