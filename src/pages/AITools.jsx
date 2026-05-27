import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Sparkles, Bot, Loader2, ListPlus } from 'lucide-react';

export function AITools() {
  const [loading, setLoading] = useState(false);
  const [points, setPoints] = useState('');
  const [result, setResult] = useState('');

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!points) return;
    setLoading(true);
    
    // Simulate AI delay
    setTimeout(() => {
      setResult("Join us for an exclusive, immersive experience where industry leaders converge to discuss the future of technology and innovation. This event will feature keynote presentations from top executives, interactive breakout sessions, and unparalleled networking opportunities. Whether you're a seasoned professional or an emerging talent, you'll leave with actionable insights and valuable connections that will propel your career forward.");
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
          AI Assistant <Sparkles className="h-6 w-6 text-indigo-500" />
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Accelerate your event creation with smart tools.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader>
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-2">
              <Bot className="h-5 w-5" />
            </div>
            <CardTitle>Magic Description Generator</CardTitle>
            <CardDescription>Turn bullet points into a compelling event description.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col space-y-4">
            <textarea
              className="flex-1 min-h-[150px] w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:focus:ring-indigo-400"
              placeholder="- Tech conference&#10;- Keynote speakers&#10;- Networking session&#10;- San Francisco"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
            />
            <Button onClick={handleGenerate} disabled={loading || !points} className="w-full gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {loading ? 'Generating...' : 'Generate Description'}
            </Button>
            
            {result && (
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 relative">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{result}</p>
                <div className="absolute top-2 right-2 space-x-2">
                  <Button variant="outline" size="sm" className="h-7 text-xs">Copy</Button>
                  <Button variant="outline" size="sm" className="h-7 text-xs">Use in Event</Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 rounded-lg flex items-center justify-center mb-2">
              <ListPlus className="h-5 w-5" />
            </div>
            <CardTitle>Smart Schedule Builder</CardTitle>
            <CardDescription>Automatically generate an event schedule based on topics.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-slate-50/50 dark:bg-slate-900/20 rounded-lg border border-dashed border-border m-6 mt-0">
            <ListPlus className="h-12 w-12 text-slate-400 mb-4" />
            <h3 className="text-lg font-medium">Coming Soon</h3>
            <p className="text-sm text-slate-500 mt-2 max-w-xs">
              We're training our models to build the perfect event schedules. Stay tuned for this feature.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
