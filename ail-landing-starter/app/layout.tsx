export const metadata = {
  title: "American Income Life | Globe Life — Recruiting",
  description: "Virtual sales opportunities with mentorship, training, and growth.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
