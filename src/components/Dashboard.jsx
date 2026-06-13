import Header from './Header';
import TodaysSales from './TodaysSales';
import VisitorInsights from './VisitorInsights';
import TotalRevenue from './TotalRevenue';
import CustomerSatisfaction from './CustomerSatisfaction';
import TargetVsReality from './TargetVsReality';
import TopProducts from './TopProducts';
import SalesMap from './SalesMap';
import VolumeServiceLevel from './VolumeServiceLevel';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard-wrapper">
      <Header />
      <div className="dashboard-content">
        {/* Row 1: Today's Sales + Visitor Insights */}
        <div className="row row-top">
          <TodaysSales />
          <VisitorInsights />
        </div>

        {/* Row 2: Total Revenue + Customer Satisfaction + Target vs Reality */}
        <div className="row row-middle">
          <TotalRevenue />
          <CustomerSatisfaction />
          <TargetVsReality />
        </div>

        {/* Row 3: Top Products + Sales Map + Volume vs Service */}
        <div className="row row-bottom">
          <TopProducts />
          <SalesMap />
          <VolumeServiceLevel />
        </div>
      </div>
    </div>
  );
}
