import ToolCard from '@/components/ToolCard';
import { getLinksByCategory } from '@/data/affiliateLinks';
import AffiliateButton from '@/components/AffiliateButton';

export const metadata = {
  title: 'Best Accounting Software 2024 - Complete Comparison Guide',
  description: 'Compare the best accounting software for small businesses. Reviews, pricing, and features of QuickBooks, FreshBooks, Wave, and more.',
};

export default function BestAccountingSoftware() {
  const accountingTools = getLinksByCategory('accounting');

  return (
    <article>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Best Accounting Software 2024: Complete Comparison Guide
      </h1>
      
      <div className="text-gray-600 mb-8">
        <p className="text-lg mb-4">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Introduction */}
      <section className="prose max-w-none mb-12">
        <p className="text-xl text-gray-700 mb-4">
          Choosing the right accounting software can make or break your business finances. 
          We've tested the top accounting solutions to help you find the perfect fit for 
          your business needs and budget.
        </p>
        <p className="text-lg text-gray-700">
          Whether you're a freelancer tracking expenses or a growing business managing 
          complex finances, the right accounting software will save you time, reduce errors, 
          and help you make better financial decisions.
        </p>
      </section>

      {/* Quick Comparison */}
      <section className="mb-12 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Quick Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-2">Software</th>
                <th className="p-2">Price</th>
                <th className="p-2">Best For</th>
                <th className="p-2">Rating</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 font-semibold">QuickBooks</td>
                <td className="p-2">$30-200/month</td>
                <td className="p-2">Growing businesses</td>
                <td className="p-2">4.7/5</td>
                <td className="p-2"><AffiliateButton linkKey="quickbooks" text="Try Free" className="text-sm py-2 px-4" /></td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">FreshBooks</td>
                <td className="p-2">$17-55/month</td>
                <td className="p-2">Small businesses</td>
                <td className="p-2">4.5/5</td>
                <td className="p-2"><AffiliateButton linkKey="freshbooks" text="Try Free" className="text-sm py-2 px-4" /></td>
              </tr>
              <tr className="border-b">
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
              <h3 className="text-2xl font-bold">1. QuickBooks - Best Overall</h3>
              <span className="text-yellow-500 text-xl">★★★★★ 4.7/5</span>
            </div>
            <p className="text-gray-700 mb-4">
              QuickBooks is the industry leader for a reason. It offers comprehensive 
              accounting features, excellent integrations, and scales with your business 
              from startup to enterprise.
            </p>
            <div className="mb-4">
              <strong>Pros:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Most comprehensive feature set</li>
                <li>Excellent mobile app</li>
                <li>Huge ecosystem of integrations</li>
                <li>Great for tax preparation</li>
                <li>Scalable for growing businesses</li>
              </ul>
            </div>
            <div className="mb-4">
              <strong>Cons:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Can be overwhelming for beginners</li>
                <li>More expensive than competitors</li>
                <li>Steeper learning curve</li>
              </ul>
            </div>
            <p className="text-gray-700 mb-4">
              <strong>Pricing:</strong> Starts at $30/month. Free 30-day trial available.
            </p>
            <AffiliateButton linkKey="quickbooks" text="Try QuickBooks Free" />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">2. FreshBooks - Best for Small Businesses</h3>
              <span className="text-yellow-500 text-xl">★★★★★ 4.5/5</span>
            </div>
            <p className="text-gray-700 mb-4">
              FreshBooks combines beautiful design with powerful accounting features. 
              It's perfect for service-based businesses that need invoicing, time tracking, 
              and expense management in one place.
            </p>
            <div className="mb-4">
              <strong>Pros:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Beautiful, intuitive interface</li>
                <li>Excellent invoicing features</li>
                <li>Great time tracking</li>
                <li>Mobile app is top-notch</li>
                <li>Excellent customer support</li>
              </ul>
            </div>
            <div className="mb-4">
              <strong>Cons:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Limited inventory management</li>
                <li>Not ideal for product-based businesses</li>
                <li>Can get expensive with add-ons</li>
              </ul>
            </div>
            <p className="text-gray-700 mb-4">
              <strong>Pricing:</strong> Starts at $17/month. Free 30-day trial available.
            </p>
            <AffiliateButton linkKey="freshbooks" text="Try FreshBooks Free" />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">3. Wave - Best Free Option</h3>
              <span className="text-yellow-500 text-xl">★★★★☆ 4.3/5</span>
            </div>
            <p className="text-gray-700 mb-4">
              Wave offers completely free accounting software, making it perfect for 
              small businesses and freelancers on a tight budget. You only pay for 
              payment processing.
            </p>
            <div className="mb-4">
              <strong>Pros:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Completely free accounting</li>
                <li>Good invoicing features</li>
                <li>Receipt scanning</li>
                <li>Basic reporting included</li>
                <li>No credit card required</li>
              </ul>
            </div>
            <div className="mb-4">
              <strong>Cons:</strong>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Limited features compared to paid options</li>
                <li>Customer support is limited</li>
                <li>Payment processing fees are higher</li>
                <li>No time tracking</li>
              </ul>
            </div>
            <p className="text-gray-700 mb-4">
              <strong>Pricing:</strong> Free. Payment processing fees apply (2.9% + $0.30 per transaction).
            </p>
            <AffiliateButton linkKey="wave" text="Try Wave Free" />
          </div>
        </div>
      </section>

      {/* How to Choose */}
      <section className="mb-12 bg-blue-50 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">How to Choose the Right Accounting Software</h2>
        <div className="space-y-4 text-gray-700">
          <div>
            <strong>For Freelancers:</strong> Look for simple, affordable options like Wave 
            or FreshBooks. You need invoicing, expense tracking, and basic reporting.
          </div>
          <div>
            <strong>For Small Businesses:</strong> Consider QuickBooks or FreshBooks if you 
            need more features like inventory, payroll, or advanced reporting.
          </div>
          <div>
            <strong>For Growing Businesses:</strong> QuickBooks offers the most scalability 
            and features as you grow. Consider QuickBooks Online Plus or Advanced.
          </div>
          <div>
            <strong>For Budget-Conscious:</strong> Wave offers free accounting software, 
            perfect if you're just starting out and don't need advanced features.
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">What's the best free accounting software?</h3>
            <p className="text-gray-700">
              Wave is the best completely free accounting software. It offers invoicing, 
              expense tracking, and basic reporting at no cost. You only pay for payment 
              processing if you use it.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">Do I need accounting software or just invoicing?</h3>
            <p className="text-gray-700">
              If you only send invoices occasionally, a simple invoicing tool is enough. 
              If you need to track expenses, manage taxes, handle payroll, or generate 
              financial reports, you need full accounting software.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">Can I try these tools for free?</h3>
            <p className="text-gray-700">
              Yes! Most accounting software offers free trials. QuickBooks offers 30 days free, 
              FreshBooks offers 30 days free, and Wave is completely free forever.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-xl mb-6">
          Choose the accounting software that's right for you and take control of your finances.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <AffiliateButton linkKey="quickbooks" text="Try QuickBooks" className="bg-white text-blue-600 hover:bg-gray-100" />
          <AffiliateButton linkKey="freshbooks" text="Try FreshBooks" className="bg-white text-blue-600 hover:bg-gray-100" />
          <AffiliateButton linkKey="wave" text="Try Wave" className="bg-white text-blue-600 hover:bg-gray-100" />
        </div>
      </section>
    </article>
  );
}
