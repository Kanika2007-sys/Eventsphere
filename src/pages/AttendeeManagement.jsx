import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Search, Download, Mail, MoreHorizontal, Plus } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { useApp } from '../context/AppContext';

export function AttendeeManagement() {
  const { attendees, addAttendee, tickets } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    ticket: tickets.length > 0 ? tickets[0].name : 'General Admission'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addAttendee(formData);
    setFormData({ name: '', email: '', ticket: tickets.length > 0 ? tickets[0].name : 'General Admission' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Attendees</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Manage your guest list across all events.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4" /> {showForm ? 'Cancel' : 'Add Attendee'}
          </Button>
          <Button variant="outline" className="gap-2"><Download className="w-4 h-4" /> Export CSV</Button>
        </div>
      </div>

      {showForm && (
        <Card className="border-indigo-500/50 shadow-md">
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle>Manual Attendee Registration</CardTitle>
              <CardDescription>Manually register a guest to your event.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input name="name" value={formData.name} onChange={handleChange} placeholder="E.g. John Doe" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Ticket Type</label>
                <select 
                  name="ticket" 
                  value={formData.ticket} 
                  onChange={handleChange} 
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:focus:ring-indigo-400"
                >
                  {tickets.length === 0 ? (
                    <option value="General Admission">General Admission</option>
                  ) : (
                    tickets.map(t => <option key={t.id} value={t.name}>{t.name}</option>)
                  )}
                </select>
              </div>
            </CardContent>
            <CardFooter className="justify-end gap-2 bg-slate-50 dark:bg-slate-900/50 rounded-b-xl">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button type="submit">Register Attendee</Button>
            </CardFooter>
          </form>
        </Card>
      )}

      <Card>
        <CardContent className="p-0">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search attendees by name or email..." className="pl-9 h-9" />
            </div>
            <Button variant="outline" size="sm" className="gap-2"><Mail className="w-4 h-4" /> Message Selected</Button>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"><input type="checkbox" className="rounded border-slate-300" /></TableHead>
                <TableHead>Attendee</TableHead>
                <TableHead>Ticket Type</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Purchase Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendees.map((attendee) => (
                <TableRow key={attendee.id}>
                  <TableCell><input type="checkbox" className="rounded border-slate-300" /></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={attendee.avatar} alt={attendee.name} className="w-8 h-8 rounded-full bg-slate-200" />
                      <div>
                        <div className="font-medium text-foreground">{attendee.name}</div>
                        <div className="text-xs text-slate-500">{attendee.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{attendee.ticket}</TableCell>
                  <TableCell className="font-mono text-xs">{attendee.code}</TableCell>
                  <TableCell>{new Date(attendee.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={attendee.status === 'Checked In' ? 'success' : 'default'}>
                      {attendee.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
              {attendees.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                    No attendees found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
