import React, { useEffect, useState } from 'react';
import { usePosStore } from '../store/posStore';
import {
  Users,
  Smartphone,
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  LayoutDashboard,
  Package,
  Settings,
  ChevronRight,
  Database
} from 'lucide-react';
import { Button } from './ui/button';

export default function ServerDashboard() {
  const [pendingOutlets, setPendingOutlets] = useState<any[]>([]);
  const [approvedOutlets, setApprovedOutlets] = useState<any[]>([]);
  const { businessSetup, setCurrentPage } = usePosStore();

  const loadOutlets = async () => {
    if (window.electron) {
        const pending = await window.electron.getPendingOutlets();
        const approved = await window.electron.getApprovedOutlets();
        setPendingOutlets(pending);
        setApprovedOutlets(approved);
    }
  };

  useEffect(() => {
    loadOutlets();
    if (window.electron && window.electron.onPendingOutletsUpdate) {
        window.electron.onPendingOutletsUpdate((event, outlets) => {
            setPendingOutlets(outlets);
        });
    }
  }, []);

  const handleApprove = async (id: string) => {
    if (window.electron) {
        await window.electron.approveOutlet(id);
        loadOutlets();
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Management Hub</h1>
          <p className="text-slate-500">Central orchestration and outlet monitoring</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-slate-700">Server Online</span>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Smartphone className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-slate-500">Total Outlets</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{approvedOutlets.length}</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-slate-500">Pending Approval</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{pendingOutlets.length}</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <Activity className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-slate-500">Active Sessions</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">--</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <Database className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-slate-500">Last Global Sync</span>
          </div>
          <div className="text-sm font-bold text-slate-900">Just now</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Outlets List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">Connected Outlets</h2>
              <Button variant="ghost" size="sm" onClick={loadOutlets}>
                <Activity className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>

            <div className="divide-y divide-slate-50">
              {pendingOutlets.map(outlet => (
                <div key={outlet.id} className="p-6 flex items-center justify-between bg-orange-50/30">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm">
                      <Smartphone className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">{outlet.name}</div>
                      <div className="text-xs text-slate-500">{outlet.ip} • Pending Approval</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => handleApprove(outlet.id)}
                    >
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-100 hover:bg-red-50">
                      Reject
                    </Button>
                  </div>
                </div>
              ))}

              {approvedOutlets.length === 0 && pendingOutlets.length === 0 && (
                <div className="p-12 text-center text-slate-400">
                  <Smartphone className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p>No outlets connected yet.</p>
                </div>
              )}

              {approvedOutlets.map(outlet => (
                <div key={outlet.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-100 rounded-xl">
                      <Smartphone className="w-6 h-6 text-slate-600" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">{outlet.name}</div>
                      <div className="text-xs text-slate-500">{outlet.ip} • Online</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View Details
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-200">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-blue-400" />
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => setCurrentPage('inventory')}
                className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-blue-400" />
                  <span className="font-medium">Master Catalog</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
              </button>

              <button
                onClick={() => setCurrentPage('register')}
                className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-purple-400" />
                  <span className="font-medium">User Directory</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
              </button>

              <button
                onClick={() => setCurrentPage('settings')}
                className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Settings className="w-5 h-5 text-orange-400" />
                  <span className="font-medium">System Settings</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-slate-500" />
              Auto-Backup Console
            </h3>
            <div className="space-y-4">
              <div className="text-xs text-slate-500 leading-relaxed">
                Automated 2-hour database pulls are active. Storage path:
              </div>
              <div className="p-3 bg-slate-50 rounded-lg text-[10px] font-mono text-slate-600 break-all border border-slate-100">
                Documents/WhizPOS/Outlets/
              </div>
              <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                Next backup: in 1h 45m
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
