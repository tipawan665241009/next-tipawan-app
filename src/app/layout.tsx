import "./globals.css";


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0f0f0f] text-white min-h-screen flex justify-center items-center">
        <main className="flex justify-center items-center w-full h-full">
          {children}
        </main>
      </body>
    </html>
  );
}
