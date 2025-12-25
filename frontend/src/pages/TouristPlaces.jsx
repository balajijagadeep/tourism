import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { touristPlaces } from '../data/mock';
import { MapPin, Clock, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const TouristPlaces = () => {
  const [searchParams] = useSearchParams();
  const stateParam = searchParams.get('state');
  
  const [activeState, setActiveState] = useState(stateParam === 'ap' ? 'andhraPradesh' : stateParam === 'telangana' ? 'telangana' : 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    if (stateParam === 'ap') setActiveState('andhraPradesh');
    else if (stateParam === 'telangana') setActiveState('telangana');
  }, [stateParam]);

  const allPlaces = [
    ...touristPlaces.andhraPradesh,
    ...touristPlaces.telangana
  ];

  const getFilteredPlaces = () => {
    let places = activeState === 'all' ? allPlaces :
                 activeState === 'andhraPradesh' ? touristPlaces.andhraPradesh :
                 touristPlaces.telangana;

    if (searchQuery) {
      places = places.filter(place => 
        place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        place.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterCategory !== 'all') {
      places = places.filter(place => 
        place.category.toLowerCase().includes(filterCategory.toLowerCase())
      );
    }

    return places;
  };

  const filteredPlaces = getFilteredPlaces();
  const categories = ['all', 'Heritage', 'Religious', 'Beach', 'Hill Station', 'Entertainment', 'Leisure'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Discover Tourist Places
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the magnificent heritage, culture, and natural beauty of AP & Telangana
          </p>
        </div>

        {/* State Toggle */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button
            onClick={() => setActiveState('all')}
            variant={activeState === 'all' ? 'default' : 'outline'}
            className={`px-6 transition-all ${
              activeState === 'all' 
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                : 'hover:bg-emerald-50 hover:border-emerald-600'
            }`}
          >
            All Places
          </Button>
          <Button
            onClick={() => setActiveState('andhraPradesh')}
            variant={activeState === 'andhraPradesh' ? 'default' : 'outline'}
            className={`px-6 transition-all ${
              activeState === 'andhraPradesh' 
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                : 'hover:bg-emerald-50 hover:border-emerald-600'
            }`}
          >
            Andhra Pradesh
          </Button>
          <Button
            onClick={() => setActiveState('telangana')}
            variant={activeState === 'telangana' ? 'default' : 'outline'}
            className={`px-6 transition-all ${
              activeState === 'telangana' 
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                : 'hover:bg-emerald-50 hover:border-emerald-600'
            }`}
          >
            Telangana
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search places by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-6 text-base"
            />
          </div>
          <div className="md:w-64">
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="py-6">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Places Grid */}
        {filteredPlaces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlaces.map((place) => (
              <Card 
                key={place.id} 
                className="group overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-none"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <Badge className="absolute top-4 right-4 bg-emerald-600 hover:bg-emerald-700">
                    {place.category}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">{place.name}</CardTitle>
                  <div className="flex items-center text-gray-600 mt-2">
                    <MapPin className="w-4 h-4 mr-2 text-emerald-600" />
                    <span className="text-sm">{place.location}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 leading-relaxed">{place.description}</p>
                  <div className="flex items-center text-sm text-emerald-700 bg-emerald-50 px-3 py-2 rounded-lg">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="font-medium">Best Time: {place.bestTime}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No places found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TouristPlaces;
