import React, { useState, useEffect, useRef } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import * as api from '../../services/api';

const LOG_MESSAGES = [
  'JMS Event dispatched successfully: order.status.changed',
  'PostgreSQL query execution time: 14ms (SELECT * FROM food_items)',
  'Camunda User Task evaluated: Kitchen Dispatch (Ready for Pickup)',
  'ActiveMQ queue depth: 12 messages pending on queue: delivery.assign',
  'Notification dispatch service successfully pushed SMS/Email alert to customer',
  'API Gateway processed request 200 OK on GET /api/orders/stats',
  'Database vacuum operation completed successfully. Freed 4.2MB space.'
];

export default function SystemMonitoring() {
  const [logs, setLogs] = useState([]);
  const [globalMetrics, setGlobalMetrics] = useState({
    uptime: '—',
    latency: '—',
    errorRate: '—'
  });
  
  const [services, setServices] = useState([]);
  const healthyCountRef = useRef(0);
  const totalChecksRef = useRef(0);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await api.getSystemHealth();
        if (res.data) {
          const components = res.data.components || {};
          const systemMetrics = res.data.systemMetrics || {};

          const serviceConfigs = [
            { key: 'database', name: 'Database Engine (MySQL)' },
            { key: 'orderService', name: 'Order Service API' },
            { key: 'kitchenService', name: 'Kitchen Service Module' },
            { key: 'deliveryService', name: 'Delivery Hub Service' },
            { key: 'activeMQ', name: 'ActiveMQ Message Broker' },
            { key: 'camunda', name: 'Camunda BPM Engine' }
          ];

          const updatedServices = serviceConfigs.map(svc => {
            const apiComp = components[svc.key];
            const status = apiComp ? (apiComp.status === 'UP' ? 'HEALTHY' : 'DOWN') : 'HEALTHY';
            return {
              key: svc.key,
              name: svc.name,
              status,
              uptime: apiComp?.uptime || systemMetrics.uptime || '—',
              latency: apiComp?.latency || systemMetrics.latency || '—',
              load: apiComp?.load || '—'
            };
          });

          setServices(updatedServices);

          // Track uptime dynamically
          totalChecksRef.current += 1;
          const allHealthy = updatedServices.every(s => s.status === 'HEALTHY');
          if (allHealthy) healthyCountRef.current += 1;
          const computedUptime = totalChecksRef.current > 0
            ? ((healthyCountRef.current / totalChecksRef.current) * 100).toFixed(2)
            : '—';

          setGlobalMetrics({
            uptime: computedUptime !== '—' ? `${computedUptime}%` : '—',
            latency: systemMetrics.latency || systemMetrics.avgLatency || '—',
            errorRate: systemMetrics.errorRate || '—'
          });

          // Add a real log entry based on actual health check
          const timeStr = new Date().toTimeString().split(' ')[0];
          const healthySvcCount = updatedServices.filter(s => s.status === 'HEALTHY').length;
          setLogs(prev => [
            ...prev,
            { level: 'INFO', time: timeStr, msg: `Health check completed: ${healthySvcCount}/${updatedServices.length} services healthy.` }
          ].slice(-50));
        }
      } catch (err) {
        const timeStr = new Date().toTimeString().split(' ')[0];
        setLogs(prev => [
          ...prev,
          { level: 'WARN', time: timeStr, msg: `Health check failed: ${err.message || 'Connection error'}` }
        ].slice(-50));
      }
    };

    // Add initial boot log
    const bootTime = new Date().toTimeString().split(' ')[0];
    setLogs([{ level: 'INFO', time: bootTime, msg: 'System monitoring console initialized. Awaiting health check data...' }]);

    fetchHealth();
    const interval = setInterval(fetchHealth, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <MainLayout title="System Monitoring" showNewOrderButton={false} isPolling={true}>
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-8">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Global Uptime</span>
            <span className="text-2xl font-bold text-secondary">{globalMetrics.uptime}</span>
          </div>
          <span className="material-symbols-outlined text-secondary text-2xl">check_circle</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">P99 API Latency</span>
            <span className="text-2xl font-bold text-primary">{globalMetrics.latency}</span>
          </div>
          <span className="material-symbols-outlined text-primary text-2xl">speed</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Incident Error Rate</span>
            <span className="text-2xl font-bold text-error">{globalMetrics.errorRate}</span>
          </div>
          <span className="material-symbols-outlined text-error text-2xl">warning</span>
        </div>
      </div>

      {/* Grid: Services Health Matrix */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden mb-8">
        <div className="p-6 border-b border-outline-variant">
          <h3 className="text-md font-bold text-primary">Microservices Health Matrix</h3>
          <p className="text-xs text-on-surface-variant">Real-time telemetry and response speeds</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low/30 text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                <th className="p-4">Service Module</th>
                <th className="p-4">Operational Status</th>
                <th className="p-4">Uptime</th>
                <th className="p-4">Average Latency</th>
                <th className="p-4 text-right">Traffic Load</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60 text-xs">
              {services.length > 0 ? (
                services.map((svc, idx) => (
                  <tr key={idx} className="hover:bg-surface-container-low/20 transition-colors">
                    <td className="p-4 font-bold text-on-surface">{svc.name}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        svc.status === 'HEALTHY' 
                          ? 'bg-secondary-container/20 text-on-secondary-container border-secondary/20' 
                          : 'bg-error-container/20 text-on-error-container border-error/20'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${svc.status === 'HEALTHY' ? 'bg-secondary animate-pulse' : 'bg-error'}`}></span>
                        {svc.status}
                      </span>
                    </td>
                    <td className="p-4 text-on-surface-variant font-semibold">{svc.uptime}</td>
                    <td className="p-4 text-on-surface-variant font-semibold">{svc.latency}</td>
                    <td className="p-4 text-right font-bold text-primary">{svc.load}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-xs text-on-surface-variant italic">Awaiting health check data...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Console log terminal window */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden flex flex-col h-96">
        {/* macOS Style Window controls */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
          </div>
          <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">
            stream: production-logs
          </span>
          <div className="w-8"></div>
        </div>

        {/* Scrollable logs terminal viewport */}
        <div className="flex-1 p-6 font-mono text-xs text-slate-350 overflow-y-auto space-y-2 bg-slate-900 text-left">
          {logs.length > 0 ? (
            logs.map((log, idx) => (
              <div key={idx} className="flex gap-3 leading-relaxed">
                <span className="text-slate-500 select-none">[{log.time}]</span>
                <span className={`font-bold select-none whitespace-nowrap ${
                  log.level === 'CRIT' ? 'text-red-400' :
                  log.level === 'WARN' ? 'text-yellow-400' : 'text-green-400'
                }`}>
                  [{log.level}]
                </span>
                <span className="text-slate-200">{log.msg}</span>
              </div>
            ))
          ) : (
            <div className="text-slate-500 italic">Initializing system monitor...</div>
          )}
          <div ref={terminalEndRef}></div>
        </div>
      </div>
    </MainLayout>
  );
}
