import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, ArrowUpDown } from 'lucide-react';

interface Transaction {
  id: number;
  rawText: string;
  merchant: string;
  category: string;
  amount: number;
  paymentMode: string;
  date: string;
  month: string;
}

const mockTransactions: Transaction[] = [
  { id: 1, rawText: 'PAYMENT TO AMAZON.COM', merchant: 'Amazon', category: 'Shopping', amount: 129.99, paymentMode: 'Credit Card', date: '2024-11-15', month: 'November' },
  { id: 2, rawText: 'STARBUCKS COFFEE #1234', merchant: 'Starbucks', category: 'Food & Dining', amount: 12.50, paymentMode: 'Debit Card', date: '2024-11-14', month: 'November' },
  { id: 3, rawText: 'UBER TRIP 0934832', merchant: 'Uber', category: 'Transportation', amount: 18.75, paymentMode: 'UPI', date: '2024-11-14', month: 'November' },
  { id: 4, rawText: 'NETFLIX MONTHLY SUBSCRIPTION', merchant: 'Netflix', category: 'Entertainment', amount: 15.99, paymentMode: 'Credit Card', date: '2024-11-13', month: 'November' },
  { id: 5, rawText: 'SHELL GAS STATION', merchant: 'Shell', category: 'Transportation', amount: 45.20, paymentMode: 'Debit Card', date: '2024-11-12', month: 'November' },
  { id: 6, rawText: 'WALMART SUPERCENTER', merchant: 'Walmart', category: 'Shopping', amount: 87.34, paymentMode: 'Credit Card', date: '2024-11-11', month: 'November' },
  { id: 7, rawText: 'SPOTIFY PREMIUM', merchant: 'Spotify', category: 'Entertainment', amount: 9.99, paymentMode: 'Credit Card', date: '2024-11-10', month: 'November' },
  { id: 8, rawText: 'CHIPOTLE MEXICAN GRILL', merchant: 'Chipotle', category: 'Food & Dining', amount: 24.50, paymentMode: 'Debit Card', date: '2024-11-09', month: 'November' },
  { id: 9, rawText: 'WHOLE FOODS MARKET', merchant: 'Whole Foods', category: 'Shopping', amount: 156.78, paymentMode: 'Credit Card', date: '2024-11-08', month: 'November' },
  { id: 10, rawText: 'APPLE.COM/BILL', merchant: 'Apple', category: 'Technology', amount: 99.99, paymentMode: 'Credit Card', date: '2024-11-07', month: 'November' },
];

const Results = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: keyof Transaction; direction: 'asc' | 'desc' } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleSort = (key: keyof Transaction) => {
    setSortConfig((current) => {
      if (current?.key === key) {
        return { key, direction: current.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };

  const filteredTransactions = mockTransactions.filter((transaction) =>
    Object.values(transaction).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (!sortConfig) return 0;
    
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedTransactions.length / itemsPerPage);
  const paginatedTransactions = sortedTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Processed Results</h1>
          <p className="text-muted-foreground">View and analyze your processed transactions</p>
        </div>

        {/* Search Bar */}
        <Card className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        {/* Results Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {[
                    { key: 'rawText', label: 'Raw Transaction Text' },
                    { key: 'merchant', label: 'Extracted Merchant' },
                    { key: 'category', label: 'Category' },
                    { key: 'amount', label: 'Amount' },
                    { key: 'paymentMode', label: 'Payment Mode' },
                    { key: 'date', label: 'Date' },
                    { key: 'month', label: 'Month' },
                  ].map((column) => (
                    <th
                      key={column.key}
                      className="text-left py-3 px-4 text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                      onClick={() => handleSort(column.key as keyof Transaction)}
                    >
                      <div className="flex items-center gap-2">
                        {column.label}
                        <ArrowUpDown className="w-4 h-4" />
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="py-3 px-4 text-muted-foreground text-sm">{transaction.rawText}</td>
                    <td className="py-3 px-4 font-medium">{transaction.merchant}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-accent/10 text-accent">
                        {transaction.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold">${transaction.amount.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">
                        {transaction.paymentMode}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{transaction.date}</td>
                    <td className="py-3 px-4 text-muted-foreground">{transaction.month}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedTransactions.length)} of {sortedTransactions.length} transactions
              </p>
              <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      currentPage === page
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary hover:bg-secondary/80'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
};

export default Results;
