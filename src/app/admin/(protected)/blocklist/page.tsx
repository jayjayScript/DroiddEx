'use client';

import React, { useEffect, useState } from 'react';
import { ShieldAlert, Search, Ban, Trash2, UserX, UserCheck, AlertTriangle, ShieldCheck } from 'lucide-react';
import api from '@/lib/axios';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';

interface LoginEvent {
  _id: string;
  user_id?: { email: string };
  ip: string;
  user_agent: string;
  blocked: boolean;
  created_at: string;
}

interface BlocklistItem {
  _id: string;
  type: 'ip' | 'email';
  value: string;
  reason: string;
  active: boolean;
}

const BlocklistAdminPage = () => {
  const [loginEvents, setLoginEvents] = useState<LoginEvent[]>([]);
  const [blocklist, setBlocklist] = useState<BlocklistItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const adminToken = Cookies.get("adminToken");
      api.defaults.headers.common["Authorization"] = `Bearer ${adminToken}`;

      const [eventsRes, blocklistRes] = await Promise.all([
        api.get('/admin/login-events'),
        api.get('/admin/blocklist')
      ]);
      setLoginEvents(eventsRes.data.data || []);
      setBlocklist(blocklistRes.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBlock = async (type: 'ip' | 'email', value: string) => {
    if (!confirm(`Are you sure you want to block this ${type}: ${value}?`)) return;
    try {
      await api.post('/admin/block', { type, value, reason: 'Manual block' });
      toast.success('Blocked successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to block');
    }
  };

  const handleUnblock = async (id: string) => {
    try {
      await api.delete(`/admin/block/${id}`);
      toast.success('Unblocked successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to unblock');
    }
  };

  return (
    <div className="md:max-w-[80%] mx-auto p-6 min-h-screen text-white">
      <h1 className="text-2xl font-bold mb-6">Security & Blocklist</h1>

      {/* Login Events Table */}
      <div className="bg-[#2a2a2a] p-6 rounded-lg mb-8">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <ShieldAlert className="text-yellow-500" /> Recent Login Events
        </h2>
        <table className="w-full text-sm text-left">
          <thead className="text-gray-400 border-b border-gray-700">
            <tr>
              <th className="p-2">IP</th>
              <th className="p-2">Email</th>
              <th className="p-2">Blocked</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loginEvents.map(event => (
              <tr key={event._id} className="border-b border-gray-800">
                <td className="p-2">{event.ip}</td>
                <td className="p-2">{event.user_id?.email || 'N/A'}</td>
                <td className="p-2">{event.blocked ? 'Yes' : 'No'}</td>
                <td className="p-2">
                  {!event.blocked && (
                    <button onClick={() => handleBlock('ip', event.ip)} className="text-red-400 hover:text-red-300">
                      <Ban className="w-4 h-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Blocklist Table */}
      <div className="bg-[#2a2a2a] p-6 rounded-lg">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Ban className="text-red-500" /> Current Blocklist
        </h2>
        <table className="w-full text-sm text-left">
          <thead className="text-gray-400 border-b border-gray-700">
            <tr>
              <th className="p-2">Type</th>
              <th className="p-2">Value</th>
              <th className="p-2">Reason</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blocklist.map(item => (
              <tr key={item._id} className="border-b border-gray-800">
                <td className="p-2 uppercase">{item.type}</td>
                <td className="p-2">{item.value}</td>
                <td className="p-2">{item.reason}</td>
                <td className="p-2">
                  <button onClick={() => handleUnblock(item._id)} className="text-green-400 hover:text-green-300">
                    <ShieldCheck className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BlocklistAdminPage;
