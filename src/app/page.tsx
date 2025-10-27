export default function Home() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            Xin chào, tôi là <span className="text-blue-600">Developer</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Tôi cung cấp dịch vụ lập trình Web/App, Backend API, tích hợp AI.
            Đây là ポートフォリオ thể hiện kinh nghiệm và các dự án đã thực hiện.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/contact" className="rounded-md bg-blue-600 px-4 py-2 text-white">
              Liên hệ ngay
            </a>
            <a href="/services" className="rounded-md border px-4 py-2">
              Xem dịch vụ
            </a>
          </div>
        </div>
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-600" /> Web App Next.js + Tailwind
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-600" /> Backend API Node.js/Express
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-600" /> Tích hợp AI/LLM, chatbots
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-600" /> Triển khai Vercel/Docker
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
