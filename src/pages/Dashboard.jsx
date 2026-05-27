import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Users, Ticket, DollarSign, Calendar, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { useApp } from '../context/AppContext';

export function Dashboard() {
  const { events, attendees } = useApp();

  const totalRevenue = events.reduce((sum, e) => sum + (e.revenue || 0), 0);
  const totalRegistrations = attendees.length;
  const totalCheckIns = attendees.filter(a => a.status === 'Checked In').length;
  const activeEvents = events.filter(e => e.status === 'Published').length;

  const data = [
    { name: 'Jan', revenue: 4000, registrations: 2400 },
    { name: 'Feb', revenue: 3000, registrations: 1398 },
    { name: 'Mar', revenue: 2000, registrations: 9800 },
    { name: 'Apr', revenue: 2780, registrations: 3908 },
    { name: 'May', revenue: totalRevenue > 0 ? totalRevenue : 1890, registrations: totalRegistrations > 0 ? totalRegistrations : 4800 },
  ];

  const recentActivity = [
    { id: 1, type: 'registration', user: 'Sarah Jenkins', event: 'Tech Summit 2024', time: '5 mins ago' },
    { id: 2, type: 'ticket_sale', user: 'Mike Ross', event: 'Startup Weekend', time: '12 mins ago' },
    { id: 3, type: 'refund', user: 'Amanda Waller', event: 'Design Systems Conf', time: '1 hour ago' },
    { id: 4, type: 'registration', user: 'John Doe', event: 'Tech Summit 2024', time: '2 hours ago' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Overview of your events platform performance.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
            <p className="text-xs text-green-500 mt-1 flex items-center">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
            <Users className="h-4 w-4 text-violet-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRegistrations}</div>
            <p className="text-xs text-green-500 mt-1 flex items-center">
              +180 since last week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Check-ins</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCheckIns}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center">
              Across {activeEvents} active events
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Events</CardTitle>
            <Calendar className="h-4 w-4 text-pink-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeEvents}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center">
              {events.filter(e => e.status === 'Draft').length} pending approval/draft
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue and registrations for the current year.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions across your events.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                    {activity.type === 'registration' && <Users className="h-4 w-4 text-indigo-500" />}
                    {activity.type === 'ticket_sale' && <Ticket className="h-4 w-4 text-emerald-500" />}
                    {activity.type === 'refund' && <DollarSign className="h-4 w-4 text-rose-500" />}
                  </div>
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">{activity.user}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {activity.type === 'registration' ? 'Registered for ' : 
                       activity.type === 'ticket_sale' ? 'Bought ticket for ' : 'Requested refund for '} 
                      <span className="font-medium text-foreground">{activity.event}</span>
                    </p>
                  </div>
                  <div className="ml-auto font-medium text-xs text-slate-400">
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
