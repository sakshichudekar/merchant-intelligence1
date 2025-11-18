import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Upload as UploadIcon, FileSpreadsheet, CheckCircle, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PreviewRow {
  rawText: string;
  amount: string;
  date: string;
  paymentMode: string;
}

const Upload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewData, setPreviewData] = useState<PreviewRow[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  const mockPreviewData: PreviewRow[] = [
    { rawText: 'PAYMENT TO AMAZON.COM', amount: '$129.99', date: '2024-11-15', paymentMode: '' },
    { rawText: 'STARBUCKS COFFEE #1234', amount: '$12.50', date: '2024-11-14', paymentMode: '' },
    { rawText: 'UBER TRIP 0934832', amount: '$18.75', date: '2024-11-14', paymentMode: '' },
    { rawText: 'NETFLIX MONTHLY SUBSCRIPTION', amount: '$15.99', date: '2024-11-13', paymentMode: '' },
    { rawText: 'SHELL GAS STATION', amount: '$45.20', date: '2024-11-12', paymentMode: '' },
    { rawText: 'WALMART SUPERCENTER', amount: '$87.34', date: '2024-11-11', paymentMode: '' },
    { rawText: 'SPOTIFY PREMIUM', amount: '$9.99', date: '2024-11-10', paymentMode: '' },
  ];

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const csvOrExcel = files.find(
      (f) => f.name.endsWith('.csv') || f.name.endsWith('.xlsx') || f.name.endsWith('.xls')
    );

    if (csvOrExcel) {
      handleFileSelect(csvOrExcel);
    } else {
      toast({
        title: 'Invalid file type',
        description: 'Please upload a CSV or Excel file',
        variant: 'destructive',
      });
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setPreviewData(mockPreviewData);
    toast({
      title: 'File uploaded successfully',
      description: `${selectedFile.name} is ready for processing`,
    });
  };

  const handleRemoveFile = () => {
    setFile(null);
    setPreviewData([]);
  };

  const handleProcess = () => {
    toast({
      title: 'Processing transactions...',
      description: 'Your file is being analyzed',
    });
    
    setTimeout(() => {
      navigate('/results');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Upload Transactions</h1>
          <p className="text-muted-foreground">Upload your bank transaction CSV or Excel file for analysis</p>
        </div>

        {/* Upload Area */}
        <Card className="p-8">
          {!file ? (
            <div
              onDragEnter={handleDragEnter}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                isDragging
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50 hover:bg-secondary/30'
              }`}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <UploadIcon className="w-10 h-10 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Drop your file here</h3>
                  <p className="text-muted-foreground">or click to browse</p>
                </div>
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileInput}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button variant="gradient" size="lg" className="cursor-pointer" asChild>
                    <span>
                      <FileSpreadsheet className="w-5 h-5 mr-2" />
                      Browse Files
                    </span>
                  </Button>
                </label>
                <p className="text-sm text-muted-foreground">Supports CSV and Excel files</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-success/10 border border-success/20">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-success" />
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={handleRemoveFile}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Preview Section */}
        {previewData.length > 0 && (
          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">File Preview</h3>
                <span className="text-sm text-muted-foreground">Showing first {previewData.length} rows</span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Raw Transaction Text</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Payment Mode</th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((row, i) => (
                      <tr key={i} className="border-b border-border hover:bg-secondary/50 transition-colors">
                        <td className="py-3 px-4">{row.rawText}</td>
                        <td className="py-3 px-4 font-semibold">{row.amount}</td>
                        <td className="py-3 px-4 text-muted-foreground">{row.date}</td>
                        <td className="py-3 px-4 text-muted-foreground italic">{row.paymentMode || 'Not processed'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pt-4 flex justify-end">
                <Button
                  onClick={handleProcess}
                  variant="gradient"
                  size="lg"
                  className="gap-2"
                >
                  Process Transactions
                  <CheckCircle className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Upload;
