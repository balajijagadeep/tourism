import React from 'react';
import { aboutInfo } from '../data/mock';
import { TrendingUp, Award, DollarSign, Utensils, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  const iconMap = {
    "Comprehensive Information": <TrendingUp className="w-8 h-8" />,
    "Curated Recommendations": <Award className="w-8 h-8" />,
    "Budget-Friendly Options": <DollarSign className="w-8 h-8" />,
    "Local Cuisine Guide": <Utensils className="w-8 h-8" />
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {aboutInfo.title}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {aboutInfo.mission}
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-10 md:p-16 text-white mb-16 shadow-xl">
          <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
          <p className="text-lg text-emerald-50 leading-relaxed text-center max-w-4xl mx-auto">
            {aboutInfo.description}
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aboutInfo.features.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-none bg-white"
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      {iconMap[feature.title] || <CheckCircle className="w-8 h-8" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-10 md:p-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {aboutInfo.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-emerald-600 mb-3">
                  {stat.value}
                </div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tourism Importance */}
        <div className="mt-16 bg-white rounded-2xl p-10 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Tourism in AP & Telangana</h2>
          <div className="prose max-w-none text-gray-600 space-y-4">
            <p className="text-lg leading-relaxed">
              Andhra Pradesh and Telangana are home to some of India's most magnificent heritage sites, natural wonders, and cultural treasures. From the iconic Charminar in Hyderabad to the breathtaking Gandikota Canyon, these states offer diverse experiences for every type of traveler.
            </p>
            <p className="text-lg leading-relaxed">
              Tourism plays a vital role in the economic development of both states, creating employment opportunities and promoting cultural exchange. Our platform helps bridge the gap between tourists and local experiences, making travel more accessible, informative, and enjoyable.
            </p>
            <p className="text-lg leading-relaxed">
              Whether you're a spiritual seeker visiting ancient temples, an adventure enthusiast exploring hill stations, a history buff discovering forts and monuments, or a food lover savoring authentic regional cuisine, AP & Telangana have something special for everyone.
            </p>
          </div>
        </div>

        {/* How We Help */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-8 text-white text-center">
            <div className="text-3xl font-bold mb-2">Plan</div>
            <p className="text-emerald-50">Discover places, check best visiting times, and plan your itinerary</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl p-8 text-white text-center">
            <div className="text-3xl font-bold mb-2">Book</div>
            <p className="text-blue-50">Find and book accommodations that fit your budget and preferences</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-8 text-white text-center">
            <div className="text-3xl font-bold mb-2">Explore</div>
            <p className="text-orange-50">Experience authentic cuisine and immerse in local culture</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
