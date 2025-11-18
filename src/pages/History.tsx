import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { FileText, TrendingUp, Trash2, Calendar, Hash } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface UploadHistory {
  id: number;
  fileName: string;
  uploadDate: string;
  transactionCount: number;
  totalAmount: number;
}

const mockHistory: UploadHistory[] = [
  { id: 1, fileName: 'bank_transactions_nov_2024.csv', uploadDate: '2024-11-15', transactionCount: 47, totalAmount: 2845.67 },
  { id: 2, fileName: 'credit_card_statement_oct_2024.xlsx', uploadDate: '2024-10-28', transactionCount: 62, totalAmount: 3921.43 },
  { id: 3, fileName: 'september_transactions.csv', uploadDate: '2024-09-30', transactionCount: 38, totalAmount: 2156.89 },
  { id: 4, fileName: 'august_spending.xlsx', uploadDate: '2024-08-31', transactionCount: 51, totalAmount: 3487.21 },
];

const History = () => {
  const [history, setHistory] = useState<UploadHistory[]>(mockHistory);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleViewAnalytics = (id: number) => {
    navigate('/dashboard');
  };

  const handleDelete = (id: number, fileName: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    toast({
      title: 'Upload deleted',
      description: `${fileName} has been removed from history`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Upload History</h1>
          <p className="text-muted-foreground">View and manage your previously uploaded transaction files</p>
        </div>

        {/* History List */}
        {history.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center">
                <FileText className="w-10 h-10 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">No upload history</h3>
                <p className="text-muted-foreground">Upload your first transaction file to get started</p>
              </div>
              <Button variant="gradient" size="lg" onClick={() => navigate('/upload')}>
                Upload Transactions
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <Card key={item.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left: File Info */}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                      <FileText className="w-7 h-7 text-white" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">{item.fileName}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Uploaded: {item.uploadDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Hash className="w-4 h-4" />
                          <span>{item.transactionCount} transactions</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          <span className="font-semibold">${item.totalAmount.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="default"
                      onClick={() => handleViewAnalytics(item.id)}
                      className="gap-2"
                    >
                      <TrendingUp className="w-4 h-4" />
                      View Analytics
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(item.id, item.fileName)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Summary Stats */}
        {history.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Uploads</p>
                <h3 className="text-3xl font-bold">{history.length}</h3>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Transactions</p>
                <h3 className="text-3xl font-bold">
                  {history.reduce((sum, item) => sum + item.transactionCount, 0)}
                </h3>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <h3 className="text-3xl font-bold">
                  ${history.reduce((sum, item) => sum + item.totalAmount, 0).toFixed(2)}
                </h3>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default History;
