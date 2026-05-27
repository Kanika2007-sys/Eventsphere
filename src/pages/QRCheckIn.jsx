import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { QrCode, CheckCircle2, XCircle, Camera, CameraOff } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Scanner } from '@yudiel/react-qr-scanner';
import { useApp } from '../context/AppContext';

export function QRCheckIn() {
  const { attendees, checkInAttendee } = useApp();
  
  const [code, setCode] = useState('');
  const [status, setStatus] = useState(null); // 'success' | 'error' | 'already_checked_in' | null
  const [cameraActive, setCameraActive] = useState(true);

  // Derive stats
  const totalRegistered = attendees.length;
  const checkedInCount = attendees.filter(a => a.status === 'Checked In').length;
  const checkInPercentage = totalRegistered > 0 ? (checkedInCount / totalRegistered) * 100 : 0;

  // Get recent scans (just those checked in, sorted to front for mockup purposes)
  const recentScans = attendees.filter(a => a.status === 'Checked In').slice(0, 5);

  const handleValidation = (scannedCode) => {
    if (!scannedCode) return;
    setCode(scannedCode);
    
    // Validate against context
    const { found, alreadyCheckedIn } = checkInAttendee(scannedCode);
    
    if (found && !alreadyCheckedIn) {
      setStatus('success');
    } else if (found && alreadyCheckedIn) {
      setStatus('already_checked_in');
    } else {
      setStatus('error');
    }
    
    setTimeout(() => {
      setCode('');
      setStatus(null);
    }, 3000);
  };

  const handleManualScan = (e) => {
    e.preventDefault();
    handleValidation(code);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          QR Check-in
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Scan attendee tickets using your device camera or type the code manually.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Scanner Panel */}
        <Card className="md:col-span-2 flex flex-col h-full relative overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between z-10 bg-card/80 backdrop-blur-sm border-b border-border/50">
            <div>
              <CardTitle>Live Scanner</CardTitle>
              <CardDescription>Point camera at the QR code</CardDescription>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCameraActive(!cameraActive)}
              className="gap-2"
            >
              {cameraActive ? <><CameraOff className="w-4 h-4" /> Disable Camera</> : <><Camera className="w-4 h-4" /> Enable Camera</>}
            </Button>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center p-6 space-y-6 bg-slate-950">
            <div className={`relative flex items-center justify-center w-full max-w-md aspect-square rounded-3xl overflow-hidden border-4 transition-colors duration-300 ${
              status === 'success' ? 'border-green-500' : 
              status === 'error' ? 'border-red-500' : 
              status === 'already_checked_in' ? 'border-yellow-500' :
              'border-indigo-500/50'
            }`}>
              {status === 'success' && (
                <div className="absolute inset-0 z-20 bg-green-500/20 backdrop-blur-sm flex items-center justify-center animate-in fade-in">
                  <CheckCircle2 className="w-32 h-32 text-green-500 bg-white rounded-full" />
                </div>
              )}
              {status === 'already_checked_in' && (
                <div className="absolute inset-0 z-20 bg-yellow-500/20 backdrop-blur-sm flex items-center justify-center animate-in fade-in">
                  <CheckCircle2 className="w-32 h-32 text-yellow-500 bg-white rounded-full" />
                </div>
              )}
              {status === 'error' && (
                <div className="absolute inset-0 z-20 bg-red-500/20 backdrop-blur-sm flex items-center justify-center animate-in fade-in">
                  <XCircle className="w-32 h-32 text-red-500 bg-white rounded-full animate-pulse" />
                </div>
              )}
              
              {cameraActive ? (
                <div className="absolute inset-0 z-10 w-full h-full">
                  <Scanner
                    onResult={(text) => handleValidation(text)}
                    onError={(error) => console.log(error?.message)}
                    options={{ delayBetweenScanAttempts: 1000 }}
                    styles={{ container: { width: '100%', height: '100%' } }}
                  />
                  {!status && (
                    <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 animate-[scan_2s_ease-in-out_infinite] z-20 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-500 gap-4">
                  <CameraOff className="w-16 h-16 opacity-50" />
                  <p>Camera is disabled</p>
                </div>
              )}
            </div>
            
            <form onSubmit={handleManualScan} className="w-full max-w-md flex gap-2 z-10 mt-4">
              <div className="relative flex-1">
                <QrCode className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                <Input 
                  placeholder="Or enter Ticket Code manually (e.g. EVT-0002)..." 
                  className="pl-10 h-10 bg-slate-800 text-slate-100 border-slate-700" 
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </div>
              <Button type="submit" variant="primary">Validate</Button>
            </form>
            
            <div className="text-center h-8 z-10">
              {status === 'success' && <p className="text-green-400 font-medium">Valid ticket! Attendee checked in.</p>}
              {status === 'already_checked_in' && <p className="text-yellow-400 font-medium">Ticket valid, but attendee already checked in.</p>}
              {status === 'error' && <p className="text-red-400 font-medium">Invalid or unfound ticket code.</p>}
            </div>
          </CardContent>
        </Card>

        {/* Live Stats */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Live Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                {checkedInCount} <span className="text-sm text-slate-500 font-normal">/ {totalRegistered}</span>
              </div>
              <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${checkInPercentage}%` }} />
              </div>
              <p className="text-xs text-slate-500 mt-2">{Math.round(checkInPercentage)}% of registered attendees arrived</p>
            </CardContent>
          </Card>
          
          <Card className="flex-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Recent Scans</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentScans.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-4">No recent scans</p>
              ) : recentScans.map((a) => (
                <div key={a.id} className="flex justify-between items-center text-sm border-b border-border last:border-0 pb-2 last:pb-0">
                  <div>
                    <p className="font-medium text-foreground">{a.code}</p>
                    <p className="text-xs text-slate-500">{a.name}</p>
                  </div>
                  <Badge variant="success">Checked In</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
