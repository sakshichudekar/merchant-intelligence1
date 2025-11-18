import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/ui/card';
import { TrendingUp, ShoppingBag, CreditCard, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Mock data
const monthlySpending = [
  { month: 'Jan', amount: 4200 },
  { month: 'Feb', amount: 3800 },
  { month: 'Mar', amount: 4500 },
  { month: 'Apr', amount: 4100 },
  { month: 'May', amount: 5200 },
  { month: 'Jun', amount: 4800 },
];

const categoryData = [
  { name: 'Food & Dining', value: 3400, color: 'hsl(210, 100%, 45%)' },
  { name: 'Shopping', value: 2800, color: 'hsl(174, 65%, 45%)' },
  { name: 'Transportation', value: 1200, color: 'hsl(150, 60%, 50%)' },
  { name: 'Entertainment', value: 980, color: 'hsl(280, 70%, 60%)' },
  { name: 'Utilities', value: 750, color: 'hsl(30, 80%, 55%)' },
];

const merchantData = [
  { name: 'Amazon', amount: 1850 },
  { name: 'Starbucks', amount: 680 },
  { name: 'Uber', amount: 520 },
  { name: 'Spotify', amount: 450 },
  { name: 'Netflix', amount: 380 },
];

const paymentModeData = [
  { name: 'Credit Card', value: 5200, color: 'hsl(210, 100%, 45%)' },
  { name: 'Debit Card', value: 2800, color: 'hsl(174, 65%, 45%)' },
  { name: 'UPI', value: 1500, color: 'hsl(150, 60%, 50%)' },
];

const recentTransactions = [
  { merchant: 'Amazon', category: 'Shopping', amount: 129.99, date: '2024-11-15', mode: 'Credit Card' },
  { merchant: 'Starbucks', category: 'Food & Dining', amount: 12.50, date: '2024-11-14', mode: 'Debit Card' },
  { merchant: 'Uber', category: 'Transportation', amount: 18.75, date: '2024-11-14', mode: 'UPI' },
  { merchant: 'Netflix', category: 'Entertainment', amount: 15.99, date: '2024-11-13', mode: 'Credit Card' },
  { merchant: 'Shell', category: 'Transportation', amount: 45.20, date: '2024-11-12', mode: 'Debit Card' },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Track your spending patterns and merchant insights</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Spends</p>
                <h3 className="text-2xl font-bold mt-1">$9,480</h3>
                <div className="flex items-center gap-1 mt-2 text-success text-sm">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>12.5%</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Top Category</p>
                <h3 className="text-2xl font-bold mt-1">Food</h3>
                <p className="text-sm text-muted-foreground mt-2">$3,400</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-success/10 to-success/5 border-success/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Top Merchant</p>
                <h3 className="text-2xl font-bold mt-1">Amazon</h3>
                <p className="text-sm text-muted-foreground mt-2">$1,850</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-success" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Monthly</p>
                <h3 className="text-2xl font-bold mt-1">$4,450</h3>
                <div className="flex items-center gap-1 mt-2 text-destructive text-sm">
                  <ArrowDownRight className="w-4 h-4" />
                  <span>3.2%</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Spending */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Monthly Spending Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlySpending}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Line type="monotone" dataKey="amount" stroke="hsl(210, 100%, 45%)" strokeWidth={3} dot={{ fill: 'hsl(210, 100%, 45%)', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Category Pie Chart */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Category-wise Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Merchant Bar Chart */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Top Merchants</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={merchantData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="amount" fill="hsl(174, 65%, 45%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Payment Mode Pie Chart */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Payment Methods</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={paymentModeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {paymentModeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Merchant</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Payment Mode</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((transaction, i) => (
                  <tr key={i} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="py-3 px-4 font-medium">{transaction.merchant}</td>
                    <td className="py-3 px-4 text-muted-foreground">{transaction.category}</td>
                    <td className="py-3 px-4 font-semibold">${transaction.amount}</td>
                    <td className="py-3 px-4 text-muted-foreground">{transaction.date}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">
                        {transaction.mode}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
