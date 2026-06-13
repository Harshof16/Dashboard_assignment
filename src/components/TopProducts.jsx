import './TopProducts.css';

const products = [
  { rank: '01', name: 'Home Decor Range', popularity: 45, color: '#4f46e5', badgeBg: '#eef2ff', badgeColor: '#4f46e5' },
  { rank: '02', name: 'Disney Princess Pink Bag 18', popularity: 29, color: '#10b981', badgeBg: '#f0fdf4', badgeColor: '#10b981' },
  { rank: '03', name: 'Bathroom Essentials', popularity: 18, color: '#7c3aed', badgeBg: '#f5f3ff', badgeColor: '#7c3aed' },
  { rank: '04', name: 'Apple Smartwatches', popularity: 25, color: '#f59e0b', badgeBg: '#fffbeb', badgeColor: '#f59e0b' },
];

export default function TopProducts() {
  return (
    <div className="chart-card top-products">
      <h2 className="section-title" style={{ marginBottom: 16 }}>Top Products</h2>
      <div className="products-table-header">
        <span>#</span>
        <span>Name</span>
        <span>Popularity</span>
        <span>Sales</span>
      </div>
      <div className="products-list">
        {products.map(p => (
          <div key={p.rank} className="product-row">
            <span className="product-rank">{p.rank}</span>
            <span className="product-name">{p.name}</span>
            <div className="product-bar-wrap">
              <div className="product-bar" style={{ width: `${p.popularity * 2}%`, background: p.color }} />
            </div>
            <span className="product-badge" style={{ background: p.badgeBg, color: p.badgeColor }}>
              {p.popularity}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
