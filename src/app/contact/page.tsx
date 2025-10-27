export default function ContactPage() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold">Liên hệ</h2>
      <p className="mt-2 text-gray-600">
        Gửi email tới <a href="mailto:hello@example.com" className="text-blue-600">hello@example.com</a>
        {" "}hoặc điền biểu mẫu dưới đây.
      </p>
      <form className="mt-6 max-w-xl space-y-4">
        <div>
          <label className="block text-sm font-medium">Tên</label>
          <input className="mt-1 w-full rounded-md border px-3 py-2" placeholder="Tên của bạn" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" className="mt-1 w-full rounded-md border px-3 py-2" placeholder="you@example.com" />
        </div>
        <div>
          <label className="block text-sm font-medium">Nội dung</label>
          <textarea className="mt-1 w-full rounded-md border px-3 py-2" rows={4} placeholder="Mô tả nhu cầu dự án" />
        </div>
        <button type="button" className="rounded-md bg-blue-600 px-4 py-2 text-white">
          Gửi liên hệ
        </button>
      </form>
    </section>
  );
}