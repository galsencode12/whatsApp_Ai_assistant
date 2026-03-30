'use client';

import {
  MessageCircle,
  TrendingUp,
  ShoppingBag,
  Percent,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: 'Lun', ventes: 4000, conv: 2400 },
  { name: 'Mar', ventes: 3000, conv: 1398 },
  { name: 'Mer', ventes: 2000, conv: 9800 },
  { name: 'Jeu', ventes: 2780, conv: 3908 },
  { name: 'Ven', ventes: 1890, conv: 4800 },
  { name: 'Sam', ventes: 2390, conv: 3800 },
  { name: 'Dim', ventes: 3490, conv: 4300 },
];

const stats = [
  { name: 'Conversations IA', stat: '1,245', icon: MessageCircle, change: '+12%', changeType: 'increase' },
  { name: 'Ventes via WhatsApp', stat: '850,000 FCFA', icon: TrendingUp, change: '+25%', changeType: 'increase' },
  { name: 'Produits Vendus', stat: '342', icon: ShoppingBag, change: '+5%', changeType: 'increase' },
  { name: 'Taux de Conversion', stat: '24.5%', icon: Percent, change: '+2.1%', changeType: 'increase' },
];

const recentOrders = [
  { id: 'CMD-001', client: 'Fatou Diop', amount: '25,000 FCFA', status: 'Payé (Wave)', date: 'Il y a 10 min' },
  { id: 'CMD-002', client: 'Moussa Ndiaye', amount: '12,500 FCFA', status: 'En attente', date: 'Il y a 45 min' },
  { id: 'CMD-003', client: 'Awa Sow', amount: '45,000 FCFA', status: 'Payé (Orange Money)', date: 'Il y a 2h' },
  { id: 'CMD-004', client: 'Cheikh Fall', amount: '8,000 FCFA', status: 'Annulé', date: 'Il y a 3h' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Tableau de bord
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Aperçu de vos performances de vente via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.name}
            className="relative overflow-hidden rounded-lg bg-white px-4 pb-12 pt-5 shadow sm:px-6 sm:pt-6"
          >
            <dt>
              <div className="absolute rounded-md bg-[#25D366] p-3">
                <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-gray-500">{item.name}</p>
            </dt>
            <dd className="ml-16 flex items-baseline pb-6 sm:pb-7">
              <p className="text-2xl font-semibold text-gray-900">{item.stat}</p>
              <p
                className={`ml-2 flex items-baseline text-sm font-semibold ${
                  item.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {item.change}
              </p>
            </dd>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg bg-white shadow p-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Évolution des ventes (FCFA)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="ventes" stroke="#128C7E" fill="#DCF8C6" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg bg-white shadow p-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Commandes Récentes</h3>
          <div className="flow-root">
            <ul role="list" className="-my-5 divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <li key={order.id} className="py-4">
                  <div className="flex items-center space-x-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900">{order.client}</p>
                      <p className="truncate text-sm text-gray-500">{order.id} - {order.date}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-sm font-semibold text-gray-900">{order.amount}</span>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        order.status.includes('Payé') ? 'bg-green-100 text-green-800' :
                        order.status === 'En attente' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6">
            <a
              href="#"
              className="flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
            >
              Voir toutes les commandes
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
