import React, { useState, useEffect } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import KPICard from '../../components/ui/KPICard';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import * as api from '../../services/api';
import { useOrderContext } from '../../context/OrderContext';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function ExecutiveInsights() {
  const { orders, stats } = useOrderContext();

  const [revenueData, setRevenueData] = useState({ labels: [], values: [] });
  const [popularItems, setPopularItems] = useState([]);
  const [peakHourInfo, setPeakHourInfo] = useState({ peakHour: '--', peakVolume: 0 });
  const [lifecycleStats, setLifecycleStats] = useState({
    successRate: 0,
    averagePreparationTime: 0,
    totalFulfilled: 0
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [revRes, popRes, peakRes, lifeRes] = await Promise.all([
          api.getRevenueAnalytics(),
          api.getPopularItemsAnalytics(),
          api.getPeakHoursAnalytics(),
          api.getLifecycleStats()
        ]);

        if (revRes.data) {
          setRevenueData({
            labels: revRes.data.labels || [],
            values: (revRes.data.values || []).map(v => v * 75)
          });
        }
        if (popRes.data && Array.isArray(popRes.data)) {
          setPopularItems(popRes.data.map(item => ({
            name: item.name,
            category: item.category || 'Mains',
            unitsSold: item.unitsSold || 0,
            revenue: (item.revenue || 0) * 75,
            rating: item.rating || 0
          })));
        }
        if (peakRes.data) {
          let hr = peakRes.data.peakHour || '--';
          if (hr.includes(':')) {
            const parts = hr.split(':');
            const h = parseInt(parts[0]);
            const ampm = h >= 12 ? 'PM' : 'AM';
            const displayH = h % 12 || 12;
            hr = `${displayH}:${parts[1]} ${ampm}`;
          }
          setPeakHourInfo({
            peakHour: hr,
            peakVolume: peakRes.data.peakVolume || 0
          });
        }
        if (lifeRes.data) {
          setLifecycleStats({
            successRate: lifeRes.data.successRate || 0,
            averagePreparationTime: lifeRes.data.averagePreparationTime || 0,
            totalFulfilled: lifeRes.data.totalFulfilled || 0
          });
        }
      } catch (err) {
        console.warn('Analytics API error — computing from local orders', err);
        // Compute from local orders when API fails
        computeFromLocalOrders();
      }
    };

    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, [orders]);

  // Compute analytics from local order data as fallback
  const computeFromLocalOrders = () => {
    if (!orders || orders.length === 0) return;

    // Aggregate items across all orders
    const itemMap = {};
    orders.forEach(order => {
      (order.items || []).forEach(item => {
        const key = item.foodItemName;
        if (!itemMap[key]) {
          itemMap[key] = { name: key, category: 'Mains', unitsSold: 0, revenue: 0, rating: 0 };
        }
        itemMap[key].unitsSold += item.quantity || 0;
        itemMap[key].revenue += (item.totalPrice || 0) * 75;
      });
    });
    const computed = Object.values(itemMap).sort((a, b) => b.unitsSold - a.unitsSold);
    setPopularItems(computed);

    // Compute success rate
    const delivered = orders.filter(o => o.status === 'DELIVERED').length;
    const cancelled = orders.filter(o => o.status === 'CANCELLED').length;
    const total = orders.length;
    const successRate = total > 0 ? ((total - cancelled) / total * 100) : 0;
    setLifecycleStats({
      successRate: parseFloat(successRate.toFixed(1)),
      averagePreparationTime: computeAvgPrepTime(),
      totalFulfilled: delivered
    });

    // Compute revenue by day of week from order timestamps
    const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayRevenue = [0, 0, 0, 0, 0, 0, 0];
    orders.forEach(o => {
      const dayIdx = new Date(o.createdAt).getDay();
      dayRevenue[dayIdx] += (o.totalAmount || 0);
    });
    setRevenueData({ labels: dayLabels, values: dayRevenue });
  };

  const computeAvgPrepTime = () => {
    const deliveredOrders = orders.filter(o => o.status === 'DELIVERED' && o.createdAt && o.updatedAt);
    if (deliveredOrders.length === 0) return 0;
    const totalMins = deliveredOrders.reduce((sum, o) => {
      const diff = (new Date(o.updatedAt) - new Date(o.createdAt)) / 60000;
      return sum + diff;
    }, 0);
    return parseFloat((totalMins / deliveredOrders.length).toFixed(1));
  };

  const exportToCSV = () => {
    if (!popularItems || popularItems.length === 0) return;
    
    const headers = ['Dish Name,Category,Units Sold,Revenue,Rating'];
    const rows = popularItems.map(item => 
      `"${item.name}","${item.category}",${item.unitsSold},${item.revenue},"${item.rating || '--'}"`
    );
    
    const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "dish_performance.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Line chart data
  const lineData = {
    labels: revenueData.labels,
    datasets: [
      {
        label: 'Order Volume',
        data: revenueData.values,
        fill: true,
        backgroundColor: 'rgba(9, 20, 38, 0.05)',
        borderColor: '#091426',
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: '#091426',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      }
    ]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { grid: { display: false } },
      y: { min: 0 }
    }
  };

  // Compute status counts purely from orders
  const deliveredCount = orders.filter(o => o.status === 'DELIVERED').length;
  const inTransitCount = orders.filter(o => o.status === 'OUT_FOR_DELIVERY').length;
  const preparingCount = orders.filter(o => ['KITCHEN_PREPARATION', 'FOOD_READY', 'PLACED', 'PAYMENT_SUCCESS', 'PAYMENT_PROCESSING'].includes(o.status)).length;
  const cancelledCount = orders.filter(o => o.status === 'CANCELLED').length;

  // Doughnut chart data
  const doughnutData = {
    labels: ['Delivered', 'In Transit', 'Preparing', 'Cancelled'],
    datasets: [
      {
        data: [deliveredCount, inTransitCount, preparingCount, cancelledCount],
        backgroundColor: ['#006c49', '#3b82f6', '#eab308', '#ba1a1a'],
        borderWidth: 1,
        borderColor: '#fff'
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { boxWidth: 12, font: { size: 10 } }
      }
    },
    cutout: '70%'
  };

  // Dynamic trend computations
  const totalOrders = orders.length;
  const successRateLabel = lifecycleStats.successRate > 0 ? `${lifecycleStats.totalFulfilled} fulfilled` : 'No data yet';
  const prepTimeLabel = lifecycleStats.averagePreparationTime > 0 ? `Based on ${orders.filter(o => o.status === 'DELIVERED').length} deliveries` : 'No data yet';

  return (
    <MainLayout title="Executive Insights" showNewOrderButton={false} isPolling={true}>
      {/* 3 KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-8">
        <KPICard
          title="Fulfillment Success Rate"
          value={lifecycleStats.successRate > 0 ? `${lifecycleStats.successRate}%` : '—'}
          subtitle={successRateLabel}
          trend={lifecycleStats.successRate >= 95 ? 'Excellent' : lifecycleStats.successRate >= 80 ? 'Good' : lifecycleStats.successRate > 0 ? 'Needs Attention' : ''}
          trendType={lifecycleStats.successRate >= 95 ? 'positive' : lifecycleStats.successRate >= 80 ? 'neutral' : 'negative'}
          icon="trending_up"
        />
        <KPICard
          title="Avg Prep Time"
          value={lifecycleStats.averagePreparationTime > 0 ? `${lifecycleStats.averagePreparationTime} mins` : '—'}
          subtitle={prepTimeLabel}
          trend={lifecycleStats.averagePreparationTime > 0 && lifecycleStats.averagePreparationTime <= 15 ? 'Fast' : lifecycleStats.averagePreparationTime > 15 ? 'Slow' : ''}
          trendType={lifecycleStats.averagePreparationTime <= 15 ? 'positive' : 'negative'}
          icon="timer"
        />
        <KPICard
          title="Peak Order Hour"
          value={peakHourInfo.peakHour}
          subtitle={peakHourInfo.peakVolume > 0 ? `Volume: ${peakHourInfo.peakVolume} orders` : 'No data yet'}
          trend={peakHourInfo.peakVolume > 0 ? 'Tracked' : ''}
          trendType="neutral"
          icon="schedule"
        />
      </div>

      {/* Grid: Line Chart + Doughnut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-8">
        {/* Line Chart (8-cols) */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col h-96">
          <div className="flex justify-between items-baseline mb-4">
            <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Daily Order Volume</h4>
            <span className="text-xs text-on-surface-variant">{revenueData.labels.length > 0 ? 'Live data' : 'Awaiting data...'}</span>
          </div>
          <div className="flex-1 min-h-0">
            {revenueData.values.length > 0 ? (
              <Line data={lineData} options={lineOptions} />
            ) : (
              <div className="flex items-center justify-center h-full text-xs text-on-surface-variant italic">No order volume data available yet. Create orders to see trends.</div>
            )}
          </div>
        </div>

        {/* Doughnut Chart (4-cols) */}
        <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col h-96">
          <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Status Distribution</h4>
          <div className="flex-1 min-h-0 flex items-center justify-center">
            {totalOrders > 0 ? (
              <Doughnut data={doughnutData} options={doughnutOptions} />
            ) : (
              <div className="text-xs text-on-surface-variant italic text-center">No orders yet. Create orders to see status distribution.</div>
            )}
          </div>
        </div>
      </div>

      {/* Details Table: Top selling dishes */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/20">
          <div>
            <h3 className="text-md font-bold text-primary">Dish Performance Matrix</h3>
            <p className="text-xs text-on-surface-variant">Fulfillment volumes and ratings by menu category</p>
          </div>
          <div className="flex gap-2">
            <button onClick={exportToCSV} className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs font-semibold hover:bg-surface-container-low flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">download</span>
              Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low/40 text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                <th className="p-4">Dish Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Units Sold</th>
                <th className="p-4">Revenue</th>
                <th className="p-4 text-right">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60 text-xs">
              {popularItems.length > 0 ? (
                popularItems.map((item, idx) => (
                  <tr key={idx} className="hover:bg-surface-container-low/20 transition-colors">
                    <td className="p-4 font-bold text-on-surface">{item.name}</td>
                    <td className="p-4 text-on-surface-variant">{item.category}</td>
                    <td className="p-4 font-semibold">{item.unitsSold} units</td>
                    <td className="p-4 font-bold text-primary">₹{item.revenue.toLocaleString('en-IN')}</td>
                    <td className="p-4 text-right text-amber-500 font-bold">{item.rating > 0 ? `${item.rating.toFixed(1)} ★` : '—'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-xs text-on-surface-variant italic">No dish data available yet. Place orders to track performance.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}
