import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CapitalFirstLetter } from '../lib/utils';

const Dashboard = () => {
  // Sample data for the line chart
  const lineChartData = [
    { name: 'Jan', revenue: 4000, users: 2400, engagement: 2400 },
    { name: 'Feb', revenue: 3000, users: 1398, engagement: 2210 },
    { name: 'Mar', revenue: 2000, users: 9800, engagement: 2290 },
    { name: 'Apr', revenue: 2780, users: 3908, engagement: 2000 },
    { name: 'May', revenue: 1890, users: 4800, engagement: 2181 },
    { name: 'Jun', revenue: 2390, users: 3800, engagement: 2500 },
    { name: 'Jul', revenue: 3490, users: 4300, engagement: 2100 },
  ];

  // Sample stats data
  const statsData = [
    {
      title: 'Total Revenue',
      value: '$45,231',
      change: '+20.1%',
      changeType: 'positive' as const,
      description: 'from last month'
    },
    {
      title: 'Active Users',
      value: '2,350',
      change: '+180.1%',
      changeType: 'positive' as const,
      description: 'from last month'
    },
    {
      title: 'Engagement Rate',
      value: '12.5%',
      change: '-19%',
      changeType: 'negative' as const,
      description: 'from last month'
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '+5%',
      changeType: 'positive' as const,
      description: 'from last month'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-4 sm:px-6 sm:py-6">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">Welcome back! Here's what's happening with your business today.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {statsData.map((stat, index) => (
            <Card key={index} className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className={`inline-flex items-center ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.changeType === 'positive' ? '↑' : '↓'} {stat.change}
                  </span>
                  {' '}{stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Line Chart */}
        <Card className="bg-card border-border mb-6 sm:mb-8">
          <CardHeader className="px-4 sm:px-6">
            <CardTitle className="text-2xl sm:text-3xl font-bold text-foreground">Performance Overview</CardTitle>
            <CardDescription className="text-muted-foreground text-sm sm:text-base">
              Monthly revenue, users, and engagement trends
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '10px sm:12px' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '10px sm:12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px',
                      fontSize: '12px'
                    }}
                  />
                  <Legend 
                    wrapperStyle={{
                      fontSize: '12px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))', r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="users" 
                    stroke="hsl(var(--secondary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--secondary))', r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line 
                    type="monotone"
                    dataKey="engagement" 
                    stroke="hsl(330, 81%, 60%)" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(330, 81%, 60%)', r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Additional Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Recent Activity */}
          <Card className="bg-card border-border">
            <CardHeader className="px-4 sm:px-6">
              <CardTitle className="text-2xl sm:text-3xl font-semibold text-foreground">Recent Activity</CardTitle>
              <CardDescription className="text-muted-foreground text-sm sm:text-base">
                Latest user activities and system events
              </CardDescription>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <div className="space-y-3 sm:space-y-4">
                {[
                  { user: 'John Doe', action: 'Completed purchase', time: '2 minutes ago' },
                  { user: 'Jane Smith', action: 'Updated profile', time: '15 minutes ago' },
                  { user: 'Bob Johnson', action: 'Created new project', time: '1 hour ago' },
                  { user: 'Alice Brown', action: 'Shared report', time: '2 hours ago' },
                ].map((activity, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-border last:border-0 gap-1">
                    <div className="mb-1 sm:mb-0">
                      <p className="text-sm font-medium text-foreground">{activity.user}</p>
                      <p className="text-xs text-muted-foreground">{activity.action}</p>
                    </div>
                    <span className="text-xs text-muted-foreground sm:text-right">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>       

          {/* Quick Actions */}
          <Card className="bg-card border-border">
            <CardHeader className="px-4 sm:px-6">
              <CardTitle className="text-2xl sm:text-3xl font-semibold text-foreground">Quick Actions</CardTitle>
              <CardDescription className="text-muted-foreground text-sm sm:text-base">
                Common tasks and shortcuts
              </CardDescription>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  { title: 'Add User', description: 'Invite new team member' },
                  { title: 'Generate Report', description: 'Create analytics report' },
                  { title: 'Settings', description: 'Configure system settings' },
                  { title: 'Help Center', description: 'Get support and documentation' },
                ].map((action, index) => (
                  <button
                    key={index}
                    className="p-3 sm:p-4 text-left rounded-lg border border-border hover:bg-accent transition-colors"
                  >
                    <h4 className="text-sm font-medium text-foreground">{action.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
