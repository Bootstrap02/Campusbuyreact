// Fallback categories, used only if the API has none. The API (/getcategories) is the source of truth.
export const fallbackCategories = [
  'Phones', 'Laptops', 'Electronics', 'Home appliances', 'Furniture', 'Clothes', 'Shoes', 'Bags',
  'Textbooks', 'Apartments', 'Foods', 'Games', 'Jewelries', 'Perfumes', 'Skin Care', 'Generators',
];

export const conditions = ['New', 'Like new', 'Used', 'Fairly used', 'Refurbished'];
export const sellerTypes = [
  { value: 'individual', label: 'Individual' },
  { value: 'store', label: 'Store / business' },
];
