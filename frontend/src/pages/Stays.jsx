import React, { useState } from 'react';
import { staysAndLodges } from '../data/mock';
import { MapPin, Phone, IndianRupee, Star, Wifi, Coffee, Dumbbell, UtensilsCrossed } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const Stays = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const getFilteredStays = () => {
    let stays = staysAndLodges;

    if (searchQuery) {
      stays = stays.filter(stay => 
        stay.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stay.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      stays = stays.filter(stay => stay.type === filterType);
    }

    return stays;
  };

  const filteredStays = getFilteredStays();
  const stayTypes = ['all', 'Luxury Hotel', 'Premium Hotel', 'Mid-Range Hotel', 'Budget Hotel', 'Budget Resort', 'Camping/Lodge'];

  const getAmenityIcon = (amenity) => {
    const lowerAmenity = amenity.toLowerCase();
    if (lowerAmenity.includes('wifi')) return <Wifi className="w-4 h-4" />;
    if (lowerAmenity.includes('restaurant') || lowerAmenity.includes('dining') || lowerAmenity.includes('breakfast')) return <UtensilsCrossed className="w-4 h-4" />;
    if (lowerAmenity.includes('gym')) return <Dumbbell className="w-4 h-4" />;
    if (lowerAmenity.includes('cafe')) return <Coffee className="w-4 h-4" />;
    return <Star className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nearby Stays & Lodging
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find comfortable accommodations for your perfect getaway, from luxury hotels to budget-friendly options
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="py-6 text-base"
            />
          </div>
          <div className="md:w-64">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="py-6">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                {stayTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type === 'all' ? 'All Types' : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stays Grid */}
        {filteredStays.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStays.map((stay) => (
              <Card 
                key={stay.id} 
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-none bg-white"
              >
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <Badge 
                      variant="outline" 
                      className="bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200 text-emerald-700 font-semibold"
                    >
                      {stay.type}
                    </Badge>
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="text-sm font-semibold text-amber-700">{stay.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl text-gray-900 group-hover:text-emerald-700 transition-colors">
                    {stay.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start text-gray-600">
                      <MapPin className="w-5 h-5 mr-2 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{stay.location}</span>
                    </div>

                    <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-4 py-3 rounded-lg">
                      <IndianRupee className="w-5 h-5" />
                      <span className="font-semibold">{stay.priceRange}</span>
                      <span className="text-sm text-emerald-600">per night</span>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-3">Amenities:</p>
                      <div className="flex flex-wrap gap-2">
                        {stay.amenities.map((amenity, index) => (
                          <Badge 
                            key={index} 
                            variant="secondary" 
                            className="bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1"
                          >
                            {getAmenityIcon(amenity)}
                            <span className="text-xs">{amenity}</span>
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-600">
                          <Phone className="w-4 h-4 mr-2 text-emerald-600" />
                          <span className="text-sm font-medium">{stay.contact}</span>
                        </div>
                        <Button 
                          size="sm" 
                          className="bg-emerald-600 hover:bg-emerald-700 text-white transition-all hover:scale-105"
                        >
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No accommodations found matching your criteria</p>
          </div>
        )}

        {/* Info Banner */}
        <div className="mt-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">Need Help Booking?</h3>
          <p className="text-emerald-50 mb-6">Contact our support team for personalized recommendations and assistance</p>
          <Button size="lg" variant="secondary" className="bg-white text-emerald-700 hover:bg-gray-100 font-semibold">
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Stays;
