import React, { useState } from 'react';
import { foodAndHostels } from '../data/mock';
import { MapPin, IndianRupee, Star, Users, Wifi, Coffee } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';

const FoodHostels = () => {
  const [foodSearch, setFoodSearch] = useState('');
  const [hostelSearch, setHostelSearch] = useState('');

  const filteredFood = foodAndHostels.food.filter(item =>
    item.name.toLowerCase().includes(foodSearch.toLowerCase()) ||
    item.location.toLowerCase().includes(foodSearch.toLowerCase()) ||
    item.cuisine.toLowerCase().includes(foodSearch.toLowerCase())
  );

  const filteredHostels = foodAndHostels.hostels.filter(hostel =>
    hostel.name.toLowerCase().includes(hostelSearch.toLowerCase()) ||
    hostel.location.toLowerCase().includes(hostelSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Best Food & Hostels
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover authentic local cuisine and budget-friendly hostels for the perfect travel experience
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="food" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-10 h-12">
            <TabsTrigger value="food" className="text-base">Food Spots</TabsTrigger>
            <TabsTrigger value="hostels" className="text-base">Hostels</TabsTrigger>
          </TabsList>

          {/* Food Tab */}
          <TabsContent value="food">
            <div className="mb-8">
              <Input
                type="text"
                placeholder="Search restaurants by name, location, or cuisine..."
                value={foodSearch}
                onChange={(e) => setFoodSearch(e.target.value)}
                className="max-w-2xl mx-auto py-6 text-base"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredFood.map((food) => (
                <Card 
                  key={food.id} 
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-none bg-white"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white">
                        {food.cuisine}
                      </Badge>
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="text-sm font-semibold text-amber-700">{food.rating}</span>
                      </div>
                    </div>
                    <CardTitle className="text-2xl text-gray-900 group-hover:text-orange-600 transition-colors">
                      {food.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start text-gray-600">
                        <MapPin className="w-5 h-5 mr-2 text-orange-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{food.location}</span>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-700 mb-2">Specialty:</p>
                        <p className="text-sm text-gray-600 bg-orange-50 px-3 py-2 rounded-lg">{food.specialty}</p>
                      </div>

                      <div className="flex items-center gap-2 text-orange-700 bg-orange-50 px-4 py-3 rounded-lg">
                        <IndianRupee className="w-5 h-5" />
                        <span className="font-semibold">{food.priceRange}</span>
                        <span className="text-sm text-orange-600">for two</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredFood.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500">No restaurants found matching your search</p>
              </div>
            )}
          </TabsContent>

          {/* Hostels Tab */}
          <TabsContent value="hostels">
            <div className="mb-8">
              <Input
                type="text"
                placeholder="Search hostels by name or location..."
                value={hostelSearch}
                onChange={(e) => setHostelSearch(e.target.value)}
                className="max-w-2xl mx-auto py-6 text-base"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredHostels.map((hostel) => (
                <Card 
                  key={hostel.id} 
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-none bg-white"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge 
                        variant="outline" 
                        className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200 text-blue-700 font-semibold"
                      >
                        {hostel.type}
                      </Badge>
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="text-sm font-semibold text-amber-700">{hostel.rating}</span>
                      </div>
                    </div>
                    <CardTitle className="text-2xl text-gray-900 group-hover:text-blue-700 transition-colors">
                      {hostel.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start text-gray-600">
                        <MapPin className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{hostel.location}</span>
                      </div>

                      <div className="flex items-center gap-2 text-blue-700 bg-blue-50 px-4 py-3 rounded-lg">
                        <IndianRupee className="w-5 h-5" />
                        <span className="font-semibold">{hostel.priceRange}</span>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-700 mb-3">Amenities:</p>
                        <div className="flex flex-wrap gap-2">
                          {hostel.amenities.map((amenity, index) => (
                            <Badge 
                              key={index} 
                              variant="secondary" 
                              className="bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1"
                            >
                              {amenity.toLowerCase().includes('wifi') && <Wifi className="w-3 h-3" />}
                              {amenity.toLowerCase().includes('cafe') && <Coffee className="w-3 h-3" />}
                              {(amenity.toLowerCase().includes('social') || amenity.toLowerCase().includes('common')) && <Users className="w-3 h-3" />}
                              <span className="text-xs">{amenity}</span>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredHostels.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500">No hostels found matching your search</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Info Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-3">Local Cuisine Experience</h3>
            <p className="text-orange-50 mb-4">Taste authentic Andhra and Hyderabadi flavors at our recommended restaurants</p>
            <ul className="space-y-2 text-orange-50">
              <li>• Famous biryani spots</li>
              <li>• Traditional thali restaurants</li>
              <li>• Local street food favorites</li>
              <li>• Regional specialties</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-3">Budget-Friendly Stays</h3>
            <p className="text-blue-50 mb-4">Connect with fellow travelers and explore the culture at affordable hostels</p>
            <ul className="space-y-2 text-blue-50">
              <li>• Social spaces & events</li>
              <li>• Clean & comfortable dorms</li>
              <li>• Local travel assistance</li>
              <li>• Safe & secure environment</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodHostels;
