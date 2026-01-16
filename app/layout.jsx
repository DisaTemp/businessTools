import './globals.css';

export const metadata = {
  title: 'Best Business Tools - Reviews & Comparisons 2024',
  description: 'Find the best business tools for invoicing, accounting, payments, AI software, and productivity. Honest reviews and comparisons to help you choose the right tools.',
  keywords: 'best business tools, invoice software, accounting software, business software reviews, AI tools, productivity tools',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics - Replace with your tracking ID */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR_TRACKING_ID"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-YOUR_TRACKING_ID');
            `,
          }}
        />
      </head>
      <body className="bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-gray-900">
                  Best Business Tools
                </h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Honest reviews and comparisons to help you choose the right tools
                </p>
              </div>
              <nav className="hidden md:flex gap-6">
                <a href="/" className="text-gray-700 hover:text-blue-600 font-medium">Home</a>
                <a href="/best-invoice-software" className="text-gray-700 hover:text-blue-600 font-medium">Invoice Software</a>
                <a href="/best-accounting-software" className="text-gray-700 hover:text-blue-600 font-medium">Accounting</a>
                <a href="/best-ai-tools" className="text-gray-700 hover:text-blue-600 font-medium">AI Tools</a>
              </nav>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-gray-800 text-white mt-16 py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Best Business Tools</h3>
                <p className="text-gray-400 text-sm">
                  Honest reviews and comparisons to help you find the best business software, 
                  tools, and services for your needs.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Categories</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="/best-invoice-software" className="hover:text-white">Invoice Software</a></li>
                  <li><a href="/best-accounting-software" className="hover:text-white">Accounting Software</a></li>
                  <li><a href="/best-ai-tools" className="hover:text-white">AI Tools</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Legal</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="/about" className="hover:text-white">About Us</a></li>
                  <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
                  <li><a href="/contact" className="hover:text-white">Contact</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-8 text-center">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Best Business Tools. 
                We may earn commissions from links on this site. This never affects our reviews.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
