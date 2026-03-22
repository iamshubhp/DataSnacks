export const snackDatabase = [
  { snack_name: "Takis Fuego",       country: "Mexico",  calories: 140, rating: 4.8, price: 1.99, is_spicy: true  },
  { snack_name: "Pocky Chocolate",   country: "Japan",   calories: 170, rating: 4.6, price: 2.49, is_spicy: false },
  { snack_name: "Pringles Original", country: "USA",     calories: 150, rating: 4.2, price: 1.79, is_spicy: false },
  { snack_name: "Haw Flakes",        country: "China",   calories: 90,  rating: 3.9, price: 0.99, is_spicy: false },
  { snack_name: "Cheetos Flamin Hot",country: "USA",     calories: 160, rating: 4.7, price: 2.29, is_spicy: true  },
  { snack_name: "Meiji Yan Yan",     country: "Japan",   calories: 130, rating: 4.5, price: 1.89, is_spicy: false },
  { snack_name: "Doritos Nacho",     country: "USA",     calories: 140, rating: 4.3, price: 1.59, is_spicy: false },
  { snack_name: "Pepero Almond",     country: "Korea",   calories: 120, rating: 4.4, price: 2.19, is_spicy: false },
  { snack_name: "Lay's India Magic", country: "India",   calories: 135, rating: 4.1, price: 0.79, is_spicy: true  },
  { snack_name: "Tim Tams Original", country: "Australia",calories: 180, rating: 4.7, price: 3.49, is_spicy: false },
  { snack_name: "Bamba Peanut",      country: "Israel",  calories: 110, rating: 4.0, price: 1.29, is_spicy: false },
  { snack_name: "Haribo Goldbears",  country: "Germany", calories: 160, rating: 4.5, price: 2.99, is_spicy: false },
  { snack_name: "Walkers Cheese",    country: "UK",      calories: 132, rating: 3.8, price: 1.49, is_spicy: false },
  { snack_name: "Chilli Chips",      country: "Korea",   calories: 145, rating: 4.6, price: 1.99, is_spicy: true  },
  { snack_name: "Lays Masala",       country: "India",   calories: 138, rating: 4.2, price: 0.89, is_spicy: true  },
];

export const snackCalories = snackDatabase.map(s => s.calories);
export const snackRatings  = snackDatabase.map(s => s.rating);
export const snackPrices   = snackDatabase.map(s => s.price);
export const snackNames    = snackDatabase.map(s => s.snack_name);

export const nutritionFacts = [
  { snack_name: "Takis Fuego",       protein_g: 2,  fat_g: 8,  fiber_g: 1 },
  { snack_name: "Pocky Chocolate",   protein_g: 3,  fat_g: 7,  fiber_g: 1 },
  { snack_name: "Pringles Original", protein_g: 1,  fat_g: 9,  fiber_g: 1 },
  { snack_name: "Cheetos Flamin Hot",protein_g: 2,  fat_g: 10, fiber_g: 0 },
  { snack_name: "Meiji Yan Yan",     protein_g: 4,  fat_g: 6,  fiber_g: 2 },
  { snack_name: "Doritos Nacho",     protein_g: 2,  fat_g: 7,  fiber_g: 1 },
  { snack_name: "Pepero Almond",     protein_g: 3,  fat_g: 5,  fiber_g: 1 },
  { snack_name: "Tim Tams Original", protein_g: 2,  fat_g: 11, fiber_g: 1 },
];

export const countryAvgCalories = () => {
  const map = {};
  snackDatabase.forEach(s => {
    if (!map[s.country]) map[s.country] = { total: 0, count: 0 };
    map[s.country].total += s.calories;
    map[s.country].count++;
  });
  return Object.entries(map).map(([country, d]) => ({
    country,
    avg_calories: Math.round(d.total / d.count),
  }));
};
