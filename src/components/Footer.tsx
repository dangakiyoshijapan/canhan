export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container mx-auto px-4 py-6 text-sm text-gray-600 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} DevPortfolio. All rights reserved.</p>
        <p>
          Liên hệ: <a href="mailto:hello@example.com" className="text-blue-600">hello@example.com</a>
        </p>
      </div>
    </footer>
  );
}