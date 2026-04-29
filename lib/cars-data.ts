export interface Car {
  id: number;
  name: string;
  brand: string;
  price: number;
  year: number;
  mileage: number;
  image: string;
  description: string;
  features: string[];
  fuelType: string;
  transmission: string;
  color: string;
  condition: 'new' | 'used';
}

export const carsData: Car[] = [
  {
    id: 1,
    name: 'BMW 3 Series',
    brand: 'BMW',
    price: 45000,
    year: 2023,
    mileage: 15000,
    image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=400&fit=crop',
    description: 'Luxury sedan with premium features and excellent performance',
    features: ['Leather Seats', 'Sunroof', 'Navigation System', 'Premium Sound'],
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Black',
    condition: 'new',
  },
  {
    id: 2,
    name: 'Tesla Model 3',
    brand: 'Tesla',
    price: 55000,
    year: 2023,
    mileage: 5000,
    image: 'https://images.unsplash.com/photo-1560958089-b8a63dd8b50b?w=500&h=400&fit=crop',
    description: 'Electric vehicle with incredible performance and range',
    features: ['Autopilot', 'Electric', 'Touch Screen', 'Fast Charging'],
    fuelType: 'Electric',
    transmission: 'Automatic',
    color: 'White',
    condition: 'new',
  },
  {
    id: 3,
    name: 'Honda Civic',
    brand: 'Honda',
    price: 28000,
    year: 2022,
    mileage: 35000,
    image: 'https://images.unsplash.com/photo-1566023967268-de6d405a71d6?w=500&h=400&fit=crop',
    description: 'Reliable and economical compact car perfect for daily driving',
    features: ['Backup Camera', 'Cruise Control', 'Bluetooth', 'AUX Input'],
    fuelType: 'Petrol',
    transmission: 'Manual',
    color: 'Silver',
    condition: 'used',
  },
  {
    id: 4,
    name: 'Toyota RAV4',
    brand: 'Toyota',
    price: 35000,
    year: 2023,
    mileage: 8000,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&h=400&fit=crop',
    description: 'Spacious SUV with excellent cargo capacity and safety ratings',
    features: ['All-Wheel Drive', 'Power Windows', 'Climate Control', 'Safety Package'],
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Blue',
    condition: 'new',
  },
  {
    id: 5,
    name: 'Ford Mustang',
    brand: 'Ford',
    price: 50000,
    year: 2022,
    mileage: 25000,
    image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=500&h=400&fit=crop',
    description: 'Classic muscle car with thrilling performance and iconic design',
    features: ['V8 Engine', 'Sports Package', 'Leather Interior', 'Alloy Wheels'],
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Red',
    condition: 'used',
  },
  {
    id: 6,
    name: 'Audi A4',
    brand: 'Audi',
    price: 42000,
    year: 2023,
    mileage: 12000,
    image: 'https://images.unsplash.com/photo-1581274455760-aadfb6b83ce5?w=500&h=400&fit=crop',
    description: 'Premium sedan combining luxury with cutting-edge technology',
    features: ['Quattro AWD', 'Virtual Cockpit', 'Adaptive Suspension', 'Premium Plus'],
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Gray',
    condition: 'new',
  },
  {
    id: 7,
    name: 'Chevrolet Tahoe',
    brand: 'Chevrolet',
    price: 58000,
    year: 2023,
    mileage: 6000,
    image: 'https://images.unsplash.com/photo-1628949097136-f75a7bf2b1d3?w=500&h=400&fit=crop',
    description: 'Full-size SUV with powerful engine and luxurious interior',
    features: ['7-Seater', '4WD', 'Power Liftgate', 'Premium Stereo'],
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Black',
    condition: 'new',
  },
  {
    id: 8,
    name: 'Mazda CX-5',
    brand: 'Mazda',
    price: 32000,
    year: 2022,
    mileage: 28000,
    image: 'https://images.unsplash.com/photo-1566023967268-de6d405a71d6?w=500&h=400&fit=crop',
    description: 'Stylish crossover with great handling and fuel efficiency',
    features: ['Heated Seats', 'Blind Spot Monitoring', 'Leather Steering', 'Alloy Wheels'],
    fuelType: 'Petrol',
    transmission: 'Automatic',
    color: 'Orange',
    condition: 'used',
  },
];

export const getBrandNames = () => [...new Set(carsData.map((car) => car.brand))];
export const getPriceRange = () => {
  const prices = carsData.map((car) => car.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
};
