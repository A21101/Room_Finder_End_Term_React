import fs from 'fs';

const cities = [
  'Bangalore', 'Delhi', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Surat', 'Jaipur',
  'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara',
  'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivli', 'Vasai-Virar', 'Varanasi',
  'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Allahabad', 'Howrah', 'Ranchi', 'Gwalior', 'Jabalpur',
  'Coimbatore', 'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur', 'Kota', 'Chandigarh', 'Guwahati', 'Solapur', 'Hubli-Dharwad'
];

const types = ['Room', 'PG'];
const amenitiesList = [
  ['WiFi', 'AC', 'Furnished', 'Kitchen', 'Gym', 'Pool', 'Parking'],
  ['WiFi', 'Meals Included', 'Laundry', 'Cleaning'],
  ['WiFi', 'Study Desk', 'Kitchen Access'],
  ['WiFi', 'AC', 'Meals Included', 'Power Backup'],
  ['WiFi', 'Security', 'Meals Included']
];

const images = [
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1522771731478-44fb8a614777?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1de2d96674?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
];

let roomsData = [];
let id = 1;

cities.forEach((city, index) => {
  // Add 1-3 properties per city
  const numProperties = Math.floor(Math.random() * 3) + 1;
  
  for(let i=0; i<numProperties; i++) {
    const isRoom = Math.random() > 0.5;
    const type = isRoom ? 'Room' : 'PG';
    const price = isRoom ? Math.floor(Math.random() * 25000) + 10000 : Math.floor(Math.random() * 10000) + 5000;
    const rating = (Math.random() * 1.5 + 3.5).toFixed(1);
    const reviews = Math.floor(Math.random() * 500) + 10;
    
    roomsData.push({
      id: id++,
      title: isRoom ? `Premium ${Math.random() > 0.5 ? 'Studio' : '1BHK'} in ${city}` : `Comfortable ${Math.random() > 0.5 ? 'Boys' : 'Girls'} PG in ${city}`,
      type: type,
      price: price,
      city: city,
      location: `Central ${city} Area`,
      rating: parseFloat(rating),
      reviews: reviews,
      images: [images[Math.floor(Math.random() * images.length)]],
      amenities: amenitiesList[Math.floor(Math.random() * amenitiesList.length)],
      description: `A wonderful ${type.toLowerCase()} located in the prime area of ${city}. Close to major IT hubs, colleges, and markets. Highly recommended for students and professionals.`,
      host: {
        name: `Host ${id}`,
        avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'women' : 'men'}/${Math.floor(Math.random() * 90)}.jpg`
      }
    });
  }
});

const fileContent = `export const roomsData = ${JSON.stringify(roomsData, null, 2)};\n\nexport const citiesList = [...new Set(roomsData.map(room => room.city))].sort();\n`;

fs.writeFileSync('src/data/rooms.js', fileContent);
console.log('Successfully generated ' + roomsData.length + ' rooms across ' + cities.length + ' cities.');
