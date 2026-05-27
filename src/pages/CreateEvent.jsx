import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Upload, MapPin, Globe, Clock, Calendar as CalendarIcon, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function CreateEvent() {
  const { addEvent } = useApp();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [venueType, setVenueType] = useState('physical');
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    capacity: '',
    description: '',
    date: '',
    status: 'Published',
    sold: 0,
    revenue: 0,
    banner: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, banner: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, banner: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add default values if empty
    const eventToSave = {
      ...formData,
      name: formData.name || 'Untitled Event',
      category: formData.category || 'Uncategorized',
      date: formData.date || new Date().toISOString().split('T')[0],
      capacity: formData.capacity ? parseInt(formData.capacity) : 100,
    };

    addEvent(eventToSave);
    navigate('/dashboard');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Create Event</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Set up your new event and start selling tickets.</p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Name and describe your event.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Event Title</label>
              <Input 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                placeholder="E.g. Tech Founders Summit 2024" 
                required 
              />
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Category</label>
                <select 
                  name="category" 
                  value={formData.category} 
                  onChange={handleChange} 
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:focus:ring-indigo-400"
                >
                  <option value="">Select a category</option>
                  <option value="Technology">Technology</option>
                  <option value="Business">Business</option>
                  <option value="Design">Design</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Arts">Arts & Culture</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Maximum Capacity</label>
                <Input 
                  name="capacity" 
                  type="number" 
                  value={formData.capacity} 
                  onChange={handleChange} 
                  placeholder="E.g. 500" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Description</label>
              <textarea 
                name="description" 
                value={formData.description} 
                onChange={handleChange} 
                className="flex min-h-[100px] w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:focus:ring-indigo-400"
                placeholder="Describe what your event is about..."
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Date and Time</CardTitle>
            <CardDescription>When is your event happening?</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none flex items-center gap-2"><CalendarIcon className="h-4 w-4 text-slate-500" /> Date</label>
              <Input 
                name="date" 
                type="date" 
                value={formData.date} 
                onChange={handleChange} 
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none flex items-center gap-2"><Clock className="h-4 w-4 text-slate-500" /> Time</label>
              <Input type="time" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Event Banner</CardTitle>
            <CardDescription>Upload a high-quality image for your event header.</CardDescription>
          </CardHeader>
          <CardContent>
            {formData.banner ? (
              <div className="relative rounded-xl overflow-hidden group">
                <img src={formData.banner} alt="Event Banner" className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button type="button" variant="danger" onClick={removeImage} className="gap-2">
                    <X className="w-4 h-4" /> Remove Image
                  </Button>
                </div>
              </div>
            ) : (
              <div 
                className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-10 w-10 mb-4 text-slate-400" />
                <p className="font-medium text-sm text-foreground">Click to upload image</p>
                <p className="text-xs mt-1">SVG, PNG, JPG (max. 5MB)</p>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                />
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-end gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-b-xl">
            <Button type="button" variant="outline" onClick={() => navigate('/events')}>Cancel</Button>
            <Button type="submit">Publish Event</Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
