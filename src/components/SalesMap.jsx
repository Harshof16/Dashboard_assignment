import './ChartCard.css';
import './SalesMap.css';

export default function SalesMap() {
  return (
    <div className="chart-card sales-map-card">
      <h2 className="section-title" style={{ marginBottom: 12 }}>Sales Mapping by Country</h2>
      <div className="world-map-container">
        <svg viewBox="0 0 1000 500" className="world-map-svg" xmlns="http://www.w3.org/2000/svg">
          {/* Simple world map SVG paths */}
          {/* North America */}
          <path d="M 150 80 L 280 60 L 310 90 L 320 130 L 290 160 L 270 200 L 240 230 L 200 240 L 170 220 L 140 190 L 120 150 L 130 110 Z" fill="#fbbf24" opacity="0.85" />
          {/* South America */}
          <path d="M 220 270 L 270 260 L 290 290 L 300 330 L 280 380 L 250 420 L 220 430 L 200 400 L 190 360 L 195 310 Z" fill="#ef4444" opacity="0.85" />
          {/* Europe */}
          <path d="M 440 60 L 510 50 L 530 80 L 520 120 L 490 140 L 460 130 L 440 100 Z" fill="#e5e7eb" />
          {/* Africa */}
          <path d="M 450 160 L 520 150 L 550 180 L 555 240 L 540 310 L 510 360 L 480 370 L 455 340 L 440 280 L 435 210 Z" fill="#e5e7eb" />
          {/* Russia / Central Asia */}
          <path d="M 520 40 L 700 30 L 740 60 L 730 100 L 680 120 L 610 130 L 550 120 L 520 90 Z" fill="#e5e7eb" />
          {/* China */}
          <path d="M 680 110 L 780 100 L 810 130 L 800 170 L 760 190 L 710 185 L 680 160 Z" fill="#7c3aed" opacity="0.85" />
          {/* South/Southeast Asia */}
          <path d="M 680 195 L 730 190 L 760 210 L 750 240 L 720 250 L 690 240 Z" fill="#e5e7eb" />
          {/* Australia */}
          <path d="M 770 290 L 860 280 L 890 310 L 880 360 L 840 390 L 790 390 L 760 360 L 755 320 Z" fill="#10b981" opacity="0.85" />
          {/* Indonesia */}
          <path d="M 760 250 L 820 245 L 840 260 L 830 275 L 790 278 L 762 268 Z" fill="#3b82f6" opacity="0.85" />
          {/* India */}
          <path d="M 640 155 L 690 150 L 705 175 L 700 220 L 670 240 L 645 220 L 635 185 Z" fill="#e5e7eb" />
          {/* Japan */}
          <path d="M 840 110 L 855 105 L 865 120 L 858 135 L 843 132 Z" fill="#e5e7eb" />
          {/* UK/Scandinavia */}
          <path d="M 430 45 L 450 40 L 455 60 L 445 70 L 432 62 Z" fill="#e5e7eb" />
        </svg>
        <div className="map-legend">
          <div className="legend-item"><span style={{ background: '#fbbf24' }} />North America</div>
          <div className="legend-item"><span style={{ background: '#ef4444' }} />South America</div>
          <div className="legend-item"><span style={{ background: '#7c3aed' }} />Asia</div>
          <div className="legend-item"><span style={{ background: '#10b981' }} />Australia</div>
          <div className="legend-item"><span style={{ background: '#3b82f6' }} />SE Asia</div>
        </div>
      </div>
    </div>
  );
}
