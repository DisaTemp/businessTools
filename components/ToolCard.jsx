import { affiliateLinks } from '@/data/affiliateLinks';
import AffiliateButton from './AffiliateButton';

export default function ToolCard({ linkKey }) {
  const tool = affiliateLinks[linkKey];
  if (!tool) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900">{tool.name}</h3>
        <div className="flex items-center">
          <span className="text-yellow-500">★</span>
          <span className="ml-1 text-gray-700">{tool.rating}</span>
        </div>
      </div>
      
      <p className="text-gray-600 mb-4">{tool.description}</p>
      
      <div className="flex items-center justify-between">
        <span className="text-sm text-green-600 font-semibold">
          Commission: {tool.commission}
        </span>
        <AffiliateButton linkKey={linkKey} text="Try Now" />
      </div>
    </div>
  );
}
