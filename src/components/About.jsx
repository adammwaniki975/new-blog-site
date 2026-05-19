/**
 * About.jsx
 * 
 * Displays the about section in a sidebar with blog image and description.
 * Receives image URL and about text as props.
 * 
 * Props:
 *   - image (string): URL of the blog logo/image
 *   - about (string): Description text for the blog
 */

export default function About({ image, about }) {
  return (
    <aside className="bg-gray-100 p-6 rounded-lg shadow-md">
      <img
        src={image}
        alt="blog logo"
        className="w-full h-auto rounded-lg mb-4 object-cover"
      />
      <p className="text-gray-700 text-base leading-relaxed">{about}</p>
    </aside>
  );
}