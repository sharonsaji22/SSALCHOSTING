import { useState } from 'react';
import { MapPin, Plane, Train, Bus, Car, Navigation } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { toast } from 'sonner@2.0.3';

export function NavigationSection() {
  const [userLocation, setUserLocation] = useState('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  // Sculpture Park location - Jaigarh Fort, Jaipur
  const sculptureParks = [
    {
      name: 'Jaigarh Fort (Current - 5th Edition)',
      address: 'Jaigarh Fort, Devisinghpura, Amer, Jaipur, Rajasthan 302001, India',
      coordinates: '26.9855,75.8513',
    },
  ];

  const [selectedPark] = useState(sculptureParks[0]);

  const getCurrentLocation = () => {
    setIsLoadingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation(`${latitude},${longitude}`);
          setIsLoadingLocation(false);
          toast.success('Location detected successfully!');
        },
        (error) => {
          setIsLoadingLocation(false);
          toast.error('Unable to detect location. Please enter manually.');
          console.error('Error getting location:', error);
        }
      );
    } else {
      setIsLoadingLocation(false);
      toast.error('Geolocation is not supported by your browser.');
    }
  };

  const getDirectionsUrl = (mode: string) => {
    const origin = userLocation || 'My Location';
    const destination = selectedPark.coordinates;
    
    let travelMode = 'driving';
    switch (mode) {
      case 'transit':
        travelMode = 'transit';
        break;
      case 'walking':
        travelMode = 'walking';
        break;
      case 'driving':
      default:
        travelMode = 'driving';
        break;
    }

    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
      origin
    )}&destination=${destination}&travelmode=${travelMode}`;
  };

  const getFlightSearchUrl = () => {
    // Link to Google Flights for Jaipur
    return 'https://www.google.com/travel/flights?q=flights%20to%20jaipur';
  };

  const getTrainSearchUrl = () => {
    // Link to Indian Railways or booking site
    return 'https://www.irctc.co.in/nget/train-search';
  };

  const getBusSearchUrl = () => {
    // Link to bus booking site
    return 'https://www.redbus.in/bus-tickets/jaipur';
  };

  const handleNavigation = (mode: string) => {
    if (!userLocation) {
      toast.error('Please enter your location or use current location');
      return;
    }

    let url = '';
    switch (mode) {
      case 'flight':
        url = getFlightSearchUrl();
        break;
      case 'train':
        url = getTrainSearchUrl();
        break;
      case 'bus':
        url = getBusSearchUrl();
        break;
      default:
        url = getDirectionsUrl(mode);
    }

    window.open(url, '_blank');
  };

  return (
    <section id="navigation" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <h2 className="text-4xl lg:text-6xl mb-6">Visit The Sculpture Park</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Plan your journey to experience contemporary art in Rajasthan's magnificent heritage
              sites
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map */}
            <div className="order-2 lg:order-1">


              <div className="overflow-hidden shadow-xl border border-gray-200">
                <iframe
                  src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(
                    selectedPark.address
                  )}&zoom=14`}
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sculpture Park Location"
                />
              </div>

              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <MapPin className="text-gray-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="mb-1">{selectedPark.name}</p>
                    <p className="text-sm text-gray-600">{selectedPark.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Panel */}
            <div className="order-1 lg:order-2">
              <Card className="p-6 lg:p-8">
                <h3 className="text-2xl mb-6">Get Directions</h3>

                {/* Location Input */}
                <div className="mb-6">
                  <Label htmlFor="location" className="mb-2 block">
                    Your Location
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="location"
                      placeholder="Enter city, address or coordinates"
                      value={userLocation}
                      onChange={(e) => setUserLocation(e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={getCurrentLocation}
                      disabled={isLoadingLocation}
                      title="Use current location"
                    >
                      <Navigation size={20} />
                    </Button>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Enter your location or click the navigation icon to detect automatically
                  </p>
                </div>

                {/* Transportation Options */}
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-3">Local Transportation</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant="outline"
                        className="h-auto py-4 flex flex-col items-center gap-2"
                        onClick={() => handleNavigation('driving')}
                      >
                        <Car size={24} />
                        <span>Drive</span>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-auto py-4 flex flex-col items-center gap-2"
                        onClick={() => handleNavigation('transit')}
                      >
                        <Bus size={24} />
                        <span>Transit</span>
                      </Button>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="mb-3">Long Distance Travel</h4>
                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        className="w-full justify-start h-auto py-4"
                        onClick={() => handleNavigation('flight')}
                      >
                        <Plane className="mr-3" size={24} />
                        <div className="text-left">
                          <div>Book Flights to Jaipur</div>
                          <div className="text-sm text-gray-500">
                            Jaipur International Airport (JAI)
                          </div>
                        </div>
                      </Button>

                      <Button
                        variant="outline"
                        className="w-full justify-start h-auto py-4"
                        onClick={() => handleNavigation('train')}
                      >
                        <Train className="mr-3" size={24} />
                        <div className="text-left">
                          <div>Book Train Tickets</div>
                          <div className="text-sm text-gray-500">
                            To Jaipur Junction Railway Station
                          </div>
                        </div>
                      </Button>

                      <Button
                        variant="outline"
                        className="w-full justify-start h-auto py-4"
                        onClick={() => handleNavigation('bus')}
                      >
                        <Bus className="mr-3" size={24} />
                        <div className="text-left">
                          <div>Book Bus Tickets</div>
                          <div className="text-sm text-gray-500">To Jaipur Bus Terminal</div>
                        </div>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>Pro Tip:</strong> Jaipur is well-connected by air, rail, and road. The
                    Sculpture Park locations are approximately 15-20 km from the city center. Local
                    taxis and app-based cabs are readily available.
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Visitor Information */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card className="p-6">
              <h4 className="text-xl mb-3">Opening Hours</h4>
              <p className="text-gray-600">
                Visit during exhibition periods. Check current exhibition dates for specific
                timings.
              </p>
            </Card>
            <Card className="p-6">
              <h4 className="text-xl mb-3">Best Time to Visit</h4>
              <p className="text-gray-600">
                October to March offers pleasant weather in Jaipur. Plan your visit during the
                annual exhibition period.
              </p>
            </Card>
            <Card className="p-6">
              <h4 className="text-xl mb-3">Entry Information</h4>
              <p className="text-gray-600">
                Free entry to exhibitions. Fort entry fees may apply for general heritage site
                access.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
