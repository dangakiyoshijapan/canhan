export default function ServicesPage() {
  const services = [
    {
      title: "Phát triển Web App",
      desc: "Xây dựng ứng dụng web hiện đại bằng Next.js, Tailwind.",
    },
    {
      title: "Backend API",
      desc: "Thiết kế REST/GraphQL API với Node.js/Express/NestJS.",
    },
    {
      title: "Tích hợp AI",
      desc: "Tích hợp LLM/chatbots, xử lý ngôn ngữ tự nhiên.",
    },
    {
      title: "Triển khai và DevOps",
      desc: "Deploy trên Vercel, Docker, CI/CD tối ưu hiệu năng.",
    },
  ];
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold">Dịch vụ</h2>
      <p className="mt-2 text-gray-600">
        Tôi cung cấp các dịch vụ phát triển phần mềm end-to-end.
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div key={s.title} className="rounded-lg border bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}