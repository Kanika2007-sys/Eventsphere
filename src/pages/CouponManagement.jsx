import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Plus, Copy, Trash, Search } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { useApp } from '../context/AppContext';

export function CouponManagement() {
  const { coupons, addCoupon, deleteCoupon } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    discount: '',
    type: 'Percentage',
    limit: '',
    expiry: '',
    status: 'Active'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addCoupon({
      ...formData,
      limit: formData.limit ? parseInt(formData.limit) : null
    });
    setFormData({ code: '', discount: '', type: 'Percentage', limit: '', expiry: '', status: 'Active' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Discount Coupons</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Create promotional codes to boost sales.</p>
        </div>
        <Button className="gap-2" onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4" /> {showForm ? 'Cancel' : 'Create Coupon'}
        </Button>
      </div>

      {showForm && (
        <Card className="border-indigo-500/50 shadow-md">
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle>Create New Coupon</CardTitle>
              <CardDescription>Configure discount amount and rules.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Coupon Code</label>
                <Input name="code" value={formData.code} onChange={handleChange} placeholder="e.g. SUMMER20" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Discount Type</label>
                <select 
                  name="type" 
                  value={formData.type} 
                  onChange={handleChange} 
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:focus:ring-indigo-400"
                >
                  <option value="Percentage">Percentage (%)</option>
                  <option value="Fixed">Fixed Amount ($)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Discount Value</label>
                <Input name="discount" value={formData.discount} onChange={handleChange} placeholder="e.g. 20% or $50" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Usage Limit</label>
                <Input name="limit" type="number" value={formData.limit} onChange={handleChange} placeholder="Leave empty for unlimited" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Expiry Date</label>
                <Input name="expiry" type="date" value={formData.expiry} onChange={handleChange} required />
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
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </CardContent>
            <CardFooter className="justify-end gap-2 bg-slate-50 dark:bg-slate-900/50 rounded-b-xl">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button type="submit">Save Coupon</Button>
            </CardFooter>
          </form>
        </Card>
      )}

      <Card>
        <CardContent className="p-0">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search coupon codes..." className="pl-9 h-9" />
            </div>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Usage</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {coupons.map((coupon) => (
                <TableRow key={coupon.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <span className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-indigo-600 dark:text-indigo-400">
                        {coupon.code}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">{coupon.discount}</span>
                    <span className="text-xs text-slate-500 ml-1">({coupon.type})</span>
                  </TableCell>
                  <TableCell>
                    {coupon.usage} {coupon.limit ? `/ ${coupon.limit}` : '(No limit)'}
                  </TableCell>
                  <TableCell>{new Date(coupon.expiry).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={
                      coupon.status === 'Active' ? 'success' : 
                      coupon.status === 'Expired' ? 'danger' : 'warning'
                    }>
                      {coupon.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8" title="Copy Code"><Copy className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteCoupon(coupon.id)} className="h-8 w-8 text-red-500 hover:text-red-600" title="Delete"><Trash className="w-4 h-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {coupons.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                    No coupons created. Click "Create Coupon" to add one.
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
