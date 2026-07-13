import { Book } from '../types';

export const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    category: 'Fiction',
    price: 14.99,
    stock: 25,
    description: 'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400',
    rating: 4.6,
    reviewsCount: 142
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self-Help',
    price: 16.20,
    stock: 40,
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving—every day. James Clear, one of the world\'s leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400',
    rating: 4.9,
    reviewsCount: 389
  },
  {
    id: '3',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: 'History',
    price: 19.99,
    stock: 15,
    description: 'Earth is 4.5 billion years old. In just a fraction of that time, one species among countless others has conquered it: us. In Sapiens, Yuval Noah Harari spans the whole of human history, from the very first humans to walk the earth to the radical—and sometimes devastating—breakthroughs of the Cognitive, Agricultural and Scientific Revolutions.',
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400',
    rating: 4.8,
    reviewsCount: 220
  },
  {
    id: '4',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    category: 'Sci-Fi',
    price: 15.99,
    stock: 18,
    description: 'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Except that right now, he doesn\'t know that. He can\'t even remember his own name, let alone the nature of his assignment or how to complete it. He\'s just been asleep for a very, very long time.',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400',
    rating: 4.7,
    reviewsCount: 95
  },
  {
    id: '5',
    title: 'Educated',
    author: 'Tara Westover',
    category: 'Biography',
    price: 13.50,
    stock: 22,
    description: 'An unforgettable memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University. Educated is an account of the struggle for self-invention. It is a story of fierce family loyalty and of the grief that comes with severing the closest of ties.',
    imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400',
    rating: 4.5,
    reviewsCount: 110
  },
  {
    id: '6',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    category: 'Mystery',
    price: 12.99,
    stock: 30,
    description: 'Alicia Berenson\'s life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house with big windows overlooking a park in one of London\'s most desirable areas. One evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face, and then never speaks another word.',
    imageUrl: 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&q=80&w=400',
    rating: 4.4,
    reviewsCount: 165
  },
  {
    id: '7',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    category: 'Technology',
    price: 85.00,
    stock: 8,
    description: 'A comprehensive update to the leading algorithms text, with new material on matchings in bipartite graphs, online algorithms, machine learning, and other topics. It covers a broad range of algorithms in depth, yet makes their design and analysis accessible to all levels of readers.',
    imageUrl: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=400',
    rating: 4.7,
    reviewsCount: 45
  },
  {
    id: '8',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    category: 'Fiction',
    price: 10.99,
    stock: 35,
    description: 'Written for J.R.R. Tolkien’s own children, The Hobbit met with instant critical acclaim when it was first published in 1937. Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life, rarely traveling any farther than his pantry or cellar. But his contentment is disturbed when the wizard Gandalf and a company of dwarves arrive on his doorstep.',
    imageUrl: 'https://images.unsplash.com/photo-1618666012174-83b441c0bc76?auto=format&fit=crop&q=80&w=400',
    rating: 4.8,
    reviewsCount: 312
  }
];

export const CATEGORIES = [
  'All',
  'Fiction',
  'Sci-Fi',
  'Biography',
  'Mystery',
  'Self-Help',
  'History',
  'Technology'
];

export const INITIAL_REVIEWS = [
  {
    id: 'r1',
    userId: 'u2',
    userName: 'Jane Doe',
    bookId: '1',
    rating: 5,
    comment: 'An absolute masterpiece. It completely changed the way I look at my choices in life. Highly recommend to everyone!',
    date: '2026-06-20'
  },
  {
    id: 'r2',
    userId: 'u3',
    userName: 'David Smith',
    bookId: '1',
    rating: 4,
    comment: 'Beautiful concept and very comforting read. The writing is elegant and emotional.',
    date: '2026-06-25'
  },
  {
    id: 'r3',
    userId: 'u4',
    userName: 'Alice Johnson',
    bookId: '2',
    rating: 5,
    comment: 'James Clear is a genius. This book has practical advice that can be applied immediately to daily life. It is not just theories.',
    date: '2026-07-01'
  },
  {
    id: 'r4',
    userId: 'u5',
    userName: 'Robert Brown',
    bookId: '3',
    rating: 5,
    comment: 'Mind-blowing history of how human cooperation enabled our dominance. Truly eye-opening.',
    date: '2026-07-05'
  }
];
