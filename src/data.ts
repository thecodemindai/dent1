export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  rating: number;
  reviews: number;
}

export interface Service {
  id: string;
  title: string;
  duration: string;
  price: number;
  image: string;
  category: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Lin',
    specialty: 'Orthodontist',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=400',
    rating: 4.9,
    reviews: 128
  },
  {
    id: '2',
    name: 'Dr. James Chen',
    specialty: 'Cosmetic Dentist',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=400',
    rating: 4.8,
    reviews: 93
  },
  {
    id: '3',
    name: 'Dr. Emily Weiss',
    specialty: 'Pediatric Dentist',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=400',
    rating: 5.0,
    reviews: 215
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Teeth Whitening',
    duration: '60 min',
    price: 199,
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=300&h=400',
    category: 'Cosmetic'
  },
  {
    id: '2',
    title: 'Dental Checkup',
    duration: '30 min',
    price: 80,
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=300&h=400',
    category: 'General'
  },
  {
    id: '3',
    title: 'Invisalign Consult',
    duration: '45 min',
    price: 0,
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=300&h=400',
    category: 'Orthodontics'
  },
  {
    id: '4',
    title: 'Root Canal',
    duration: '90 min',
    price: 450,
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=300&h=400',
    category: 'Surgery'
  }
];

export const CLINIC_IMAGES = [
  {
    id: 'c1',
    title: 'Waiting Area',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600&h=400',
    category: 'Interior'
  },
  {
    id: 'c2',
    title: 'Treatment Room',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a092dd14?auto=format&fit=crop&q=80&w=600&h=400',
    category: 'Equipment'
  },
  {
    id: 'c3',
    title: 'Reception',
    image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&q=80&w=600&h=400',
    category: 'Interior'
  },
  {
    id: 'c4',
    title: 'Exterior',
    image: 'https://images.unsplash.com/photo-1582560475093-6f733202f7d5?auto=format&fit=crop&q=80&w=600&h=400',
    category: 'Exterior'
  }
];
