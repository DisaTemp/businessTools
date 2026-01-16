import ToolCard from '@/components/ToolCard';
import { getLinksByCategory } from '@/data/affiliateLinks';
import AffiliateButton from '@/components/AffiliateButton';

export const metadata = {
  title: 'Best Invoice Software 2024 - Complete Comparison Guide',
  description: 'Compare the best invoice software for freelancers and small businesses. Reviews, pricing, and features of top invoicing tools.',
};

export default function BestInvoiceSoftware() {
  const invoicingTools = getLinksByCategory('invoicing');
  const accountingTools = getLinksByCategory('accounting');

  return (
    <article>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Best Invoice Software 2024: Complete Comparison Guide
      </h1>
      
      <div className="text-gray-600 mb-8">
        <p className="text-lg mb-4">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Introduction */}
      <section className="prose max-w-none mb-12">
        <p className="text-xl text-gray-700 mb-4">
          Finding the right invoice software can save you hours every month and help you 
          get paid faster. We've tested the top invoicing tools to help you choose the 
          best one for your business.
        </p>
        <p className="text-lg text-gray-700">
          Whether you're a freelancer sending a few invoices a month or a small business 
          managing hundreds of clients, there's an invoicing solution that fits your needs 
          and budget.
        </p>
      </section>

      {/* Quick Comparison Table */}
      <section className="mb-12 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Quick Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-2">Tool</th>
                <th className="p-2">Price</th>
                <th className="p-2">Best For</th>
                <th className="p-2">Rating</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 font-semibold">FreshBooks</td>
                <td className="p-2">$17-55/month</td>
                <td className="p-2">Small businesses</td>
                <td className="p-2">4.5/5</td>
                <td className="p-2"><AffiliateButton linkKey="freshbooks" text="Try Free" className="text-sm py-2 px-4" /></td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Invoice2go</td>
                <td className="p-2">$9.99/month</td>
                <td className="p-2">Mobile users</td>
                <td className="p-2">4.4/5</td>
                <td className="p-2"><AffiliateButton linkKey="invoice2go" text="Try Free" className="text-sm py-2 px-4" /></td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Zoho Invoice</td>
                <td className="p-2">Free - $29/month</td>
                <td className="p-2">Freelancers</td>
                <td className="p-2">4.6/5</td>
                <td className="p-2"><AffiliateButton linkKey="zohoInvoice" text="Try Free" className="text-sm py-2 px-4" /></td>
              </tr>
              <tr>
                <td className="p-2 font-semibold">Wave</td>
                <td className="p-2">Free</td>
                <td className="p-2">Budget-conscious</td>
                <td className="p-2">4.3/5</td>
                <td className="p-2"><AffiliateButton linkKey="wave" text="Try Free" className="text-sm py-2 px-4" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Reviews */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Detailed Reviews</h2>
        <div className="space-y-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">1. FreshBooks - Best Overall</h3>
              <span className="text-yellow-500 text-xl">★★★★★ 4.5/5</span>
            </div>
            <p className="text-gray-700 mb-4">
              FreshBooks is our top pick for small businesses that need more than just 
              invoicing. It offers time tracking, expense management, and project management 
              all in one platform.
            </p>
            <div className="mb-4">
              <strong>Pros:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Beautiful, intuitive interface</li>
                <li>Excellent mobile app</li>
                <li>Great customer support</li>
                <li>Automated payment reminders</li>
              </ul>
            </div>
            <div className="mb-4">
              <strong>Cons:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>More expensive than competitors</li>
                <li>Limited customization on lower tiers</li>
              </ul>
            </div>
            <p className="text-gray-700 mb-4">
              <strong>Pricing:</strong> Starts at $17/month. Free 30-day trial available.
            </p>
            <AffiliateButton linkKey="freshbooks" text="Try FreshBooks Free" />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">2. Invoice2go - Best for Mobile</h3>
              <span className="text-yellow-500 text-xl">★★★★☆ 4.4/5</span>
            </div>
            <p className="text-gray-700 mb-4">
              If you're always on the go, Invoice2go's mobile-first approach makes it 
              easy to create and send invoices from anywhere.
            </p>
            <div className="mb-4">
              <strong>Pros:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Excellent mobile app</li>
                <li>Affordable pricing</li>
                <li>Simple, easy to use</li>
                <li>Offline mode available</li>
              </ul>
            </div>
            <div className="mb-4">
              <strong>Cons:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Limited features compared to competitors</li>
                <li>Web interface is basic</li>
              </ul>
            </div>
            <p className="text-gray-700 mb-4">
              <strong>Pricing:</strong> $9.99/month. Free trial available.
            </p>
            <AffiliateButton linkKey="invoice2go" text="Try Invoice2go" />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">3. Zoho Invoice - Best Free Option</h3>
              <span className="text-yellow-500 text-xl">★★★★★ 4.6/5</span>
            </div>
            <p className="text-gray-700 mb-4">
              Zoho Invoice offers a robust free tier that's perfect for freelancers just 
              starting out. The paid plans add powerful features as you grow.
            </p>
            <div className="mb-4">
              <strong>Pros:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Generous free tier</li>
                <li>Integrates with other Zoho apps</li>
                <li>Multi-currency support</li>
                <li>Good automation features</li>
              </ul>
            </div>
            <div className="mb-4">
              <strong>Cons:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Interface can be overwhelming</li>
                <li>Some features require paid plan</li>
              </ul>
            </div>
            <p className="text-gray-700 mb-4">
              <strong>Pricing:</strong> Free for up to 5 customers. Paid plans start at $9/month.
            </p>
            <AffiliateButton linkKey="zohoInvoice" text="Try Zoho Invoice Free" />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">4. Wave - Best Free Accounting</h3>
              <span className="text-yellow-500 text-xl">★★★★☆ 4.3/5</span>
            </div>
            <p className="text-gray-700 mb-4">
              Wave is completely free for invoicing and accounting, making it perfect for 
              budget-conscious small businesses.
            </p>
            <div className="mb-4">
              <strong>Pros:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Completely free</li>
                <li>Full accounting features</li>
                <li>Receipt scanning</li>
                <li>Good for small businesses</li>
              </ul>
            </div>
            <div className="mb-4">
              <strong>Cons:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Limited customization</li>
                <li>Customer support is limited</li>
                <li>Payment processing fees are higher</li>
              </ul>
            </div>
            <p className="text-gray-700 mb-4">
              <strong>Pricing:</strong> Free. Payment processing fees apply.
            </p>
            <AffiliateButton linkKey="wave" text="Try Wave Free" />
          </div>
        </div>
      </section>

      {/* How to Choose Section */}
      <section className="mb-12 bg-blue-50 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">How to Choose the Right Invoice Software</h2>
        <div className="space-y-4 text-gray-700">
          <div>
            <strong>For Freelancers:</strong> Look for simple, affordable options like 
            Invoice2go or Zoho Invoice. You don't need all the bells and whistles.
          </div>
          <div>
            <strong>For Small Businesses:</strong> Consider FreshBooks or QuickBooks if you 
            need more features like time tracking and project management.
          </div>
          <div>
            <strong>For Budget-Conscious:</strong> Wave offers free invoicing and accounting, 
            perfect if you're just starting out.
          </div>
          <div>
            <strong>For Mobile Users:</strong> Invoice2go has the best mobile experience 
            for creating invoices on the go.
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">What's the best free invoice software?</h3>
            <p className="text-gray-700">
              Wave and Zoho Invoice both offer excellent free tiers. Wave is completely free 
              for invoicing and accounting, while Zoho Invoice is free for up to 5 customers.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">Do I need accounting software or just invoicing?</h3>
            <p className="text-gray-700">
              If you only send invoices occasionally, a simple invoicing tool is enough. If you 
              need to track expenses, manage taxes, and handle bookkeeping, consider full 
              accounting software like FreshBooks or QuickBooks.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">Can I try these tools for free?</h3>
            <p className="text-gray-700">
              Yes! Most invoice software offers free trials. FreshBooks offers 30 days free, 
              and many others have free tiers or trial periods.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-xl mb-6">
          Choose the invoice software that's right for you and start getting paid faster.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <AffiliateButton linkKey="freshbooks" text="Try FreshBooks" className="bg-white text-blue-600 hover:bg-gray-100" />
          <AffiliateButton linkKey="invoice2go" text="Try Invoice2go" className="bg-white text-blue-600 hover:bg-gray-100" />
          <AffiliateButton linkKey="zohoInvoice" text="Try Zoho Invoice" className="bg-white text-blue-600 hover:bg-gray-100" />
        </div>
      </section>
    </article>
  );
}
