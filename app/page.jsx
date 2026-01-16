'use client';
import ToolCard from '@/components/ToolCard';
import { getTopRatedLinks, getLinksByCategory, affiliateLinks } from '@/data/affiliateLinks';
import Link from 'next/link';

export default function Home() {
  const topTools = getTopRatedLinks(6);
  const invoicingTools = getLinksByCategory('invoicing');
  const accountingTools = getLinksByCategory('accounting');

  return (
    <div>
      {/* Hero Section */}
      <section className="text-center mb-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-12">
        <h1 className="text-5xl font-bold mb-4">
          Find the Best Business Tools
        </h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
          We've tested hundreds of business tools so you don't have to. 
          Find the perfect solution for invoicing, accounting, AI tools, and more.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/best-invoice-software" className="bg-white hover:bg-gray-100 text-blue-600 font-bold py-3 px-6 rounded-lg transition">
            Best Invoice Software →
          </Link>
          <Link href="/best-accounting-software" className="bg-white hover:bg-gray-100 text-blue-600 font-bold py-3 px-6 rounded-lg transition">
            Best Accounting Software →
          </Link>
          <Link href="/best-ai-tools" className="bg-white hover:bg-gray-100 text-blue-600 font-bold py-3 px-6 rounded-lg transition">
            Best AI Tools →
          </Link>
        </div>
      </section>

      {/* Top Tools */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Top Rated Business Tools
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topTools.map((tool, index) => {
            // Find the key for this tool
            const toolKey = Object.keys(affiliateLinks)
              .find(key => affiliateLinks[key].name === tool.name);
            return toolKey ? <ToolCard key={index} linkKey={toolKey} /> : null;
          })}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Popular Categories
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-2xl font-bold mb-4">Invoice Software</h3>
            <p className="text-gray-600 mb-4">
              Compare the best invoicing tools for freelancers and small businesses.
            </p>
            <Link href="/best-invoice-software" className="text-blue-600 hover:underline font-semibold">
              View Comparison →
            </Link>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-2xl font-bold mb-4">Accounting Software</h3>
            <p className="text-gray-600 mb-4">
              Find the perfect accounting solution for your business needs.
            </p>
            <Link href="/best-accounting-software" className="text-blue-600 hover:underline font-semibold">
              View Comparison →
            </Link>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-2xl font-bold mb-4">AI Tools</h3>
            <p className="text-gray-600 mb-4">
              Discover the best AI-powered tools for content creation and productivity.
            </p>
            <Link href="/best-ai-tools" className="text-blue-600 hover:underline font-semibold">
              View Guide →
            </Link>
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="prose max-w-none">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Why Trust Our Reviews?
        </h2>
        <p className="text-gray-700 text-lg mb-4">
          We've spent hundreds of hours testing business tools to bring you honest, 
          unbiased reviews. Our goal is to help you find the perfect solution for 
          your specific needs.
        </p>
        <p className="text-gray-700 text-lg mb-4">
          <strong>Transparency:</strong> We may earn commissions from links on this site, 
          but this never affects our reviews. We only recommend tools we've actually tested 
          and believe in.
        </p>
        <p className="text-gray-700 text-lg">
          <strong>Updated Regularly:</strong> The business tool landscape changes fast. 
          We regularly update our reviews to reflect the latest features, pricing, and 
          changes.
        </p>
      </section>
    </div>
  );
}
