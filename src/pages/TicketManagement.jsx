import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Plus, MoreHorizontal, Trash } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function TicketManagement() {
  const { tickets, addTicket, deleteTicket } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    capacity: '',
    status: 'Active'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTicket({
      name: formData.name,
      price: parseFloat(formData.price) || 0,
      capacity: parseInt(formData.capacity) || 100,
      status: formData.status
    });
    setFormData({ name: '', price: '', capacity: '', status: 'Active' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Ticket Management</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Manage ticket tiers, pricing, and availability.</p>
        </div>
        <Button className="gap-2" onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4" /> {showForm ? 'Cancel' : 'Add Ticket Tier'}
        </Button>
      </div>

      {showForm && (
        <Card className="border-indigo-500/50 shadow-md">
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle>Create New Ticket Tier</CardTitle>
              <CardDescription>Enter the details for your new ticket type.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Ticket Name</label>
                <Input name="name" value={formData.name} onChange={handleChange} placeholder="E.g. VIP Access" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Price ($)</label>
                <Input name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} placeholder="0.00" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Capacity</label>
                <Input name="capacity" type="number" value={formData.capacity} onChange={handleChange} placeholder="100" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <select 
                  name="status" 
                  value={formData.status} 
                  onChange={handleChange} 
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:focus:ring-indigo-400"
                >
                  <option value="Active">Active</option>
                  <option value="Hidden">Hidden</option>
                  <option value="Ended">Ended</option>
                </select>
              </div>
            </CardContent>
            <CardFooter className="justify-end gap-2 bg-slate-50 dark:bg-slate-900/50 rounded-b-xl">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button type="submit">Save Ticket</Button>
            </CardFooter>
          </form>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tickets.map((ticket) => (
          <Card key={ticket.id} className="relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-1 h-full ${
              ticket.status === 'Active' ? 'bg-green-500' : 
              ticket.status === 'Sold Out' ? 'bg-red-500' : 'bg-slate-400'
            }`} />
            <CardHeader className="pb-4 border-b border-border">
              <div className="flex justify-between items-start">
                <div>
                  <Badge variant={
                    ticket.status === 'Active' ? 'success' : 
                    ticket.status === 'Sold Out' ? 'danger' : 'default'
                  } className="mb-2">
                    {ticket.status}
                  </Badge>
                  <CardTitle className="text-xl">{ticket.name}</CardTitle>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">${ticket.price}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Sales Progress</span>
                  <span className="font-medium">{ticket.sold} / {ticket.capacity}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${ticket.sold >= ticket.capacity ? 'bg-red-500' : 'bg-indigo-500'}`} 
                    style={{ width: `${Math.min(((ticket.sold || 0) / (ticket.capacity || 1)) * 100, 100)}%` }}
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm pt-2">
                <span className="text-slate-500">Revenue</span>
                <span className="font-medium text-foreground">${((ticket.sold || 0) * ticket.price).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1">Edit</Button>
                <Button variant="ghost" size="icon" onClick={() => deleteTicket(ticket.id)} className="text-red-500 hover:text-red-600"><Trash className="w-4 h-4" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {tickets.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-500 border-2 border-dashed border-border rounded-xl">
            No ticket tiers created yet. Click "Add Ticket Tier" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
