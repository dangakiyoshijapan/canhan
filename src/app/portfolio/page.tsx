export default function PortfolioPage() {
  const projects = [
    {
      name: "CRM Web App",
      tech: "Next.js, Tailwind, Node.js",
      desc: "Hệ thống quản lý khách hàng, phân quyền và báo cáo.",
    },
    {
      name: "Chatbot hỗ trợ",
      tech: "LLM, LangChain, Vercel",
      desc: "Chatbot tư vấn, tích hợp FAQ và dữ liệu nội bộ.",
    },
    {
      name: "API thanh toán",
      tech: "NestJS, PostgreSQL, Redis",
      desc: "Tích hợp cổng thanh toán, bảo mật và giám sát.",
    },
  ];
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold">ポートフォリオ</h2>
      <p className="mt-2 text-gray-600">Một số dự án tiêu biểu đã thực hiện.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div key={p.name} className="rounded-lg border bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="mt-1 text-sm text-gray-500">{p.tech}</p>
            <p className="mt-2 text-gray-600">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}