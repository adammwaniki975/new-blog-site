/*
 * Header.jsx
 * 
 * Displays the blog header with the blog name.
 * Receives the blog name as a prop and renders it in an h1 element.
 * 
 * Props:
 *   - name (string): The name of the blog to display
 */

export default function Header({ name }) {
  return (
    <header className="bg-blue-600 text-white py-8 px-4 shadow-lg">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold">{name}</h1>
      </div>
    </header>
  );
}