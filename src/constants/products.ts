export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice: number;
  tag: string;
  color: string;
  image: string;
}

export const PRODUCTS: Product[] = [
  { 
    id: '1', 
    name: 'Oversized Graphic Tee', 
    brand: 'NIKE', 
    category: 'Tops', 
    price: 1299, 
    oldPrice: 1799, 
    tag: 'BESTSELLER', 
    color: 'Black', 
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900' 
  },
  { id: '2', name: 'Everyday Denim Jacket', brand: 'LEVI’S', category: 'Outerwear', price: 3299, oldPrice: 4299, tag: 'TRENDING', color: 'Blue', image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=900' },
  { id: '3', name: 'Minimal Street Sneakers', brand: 'NIKE', category: 'Shoes', price: 2799, oldPrice: 3499, tag: 'NEW DROP', color: 'White', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900' },
  { id: '4', name: 'Classic Everyday Hoodie', brand: 'PUMA', category: 'Tops', price: 2199, oldPrice: 2999, tag: '-27%', color: 'Grey', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900' },
  { id: '5', name: 'Relaxed Fit Cargo Pants', brand: 'ZARA', category: 'Bottoms', price: 1899, oldPrice: 2499, tag: 'HOT PICK', color: 'Olive', image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=900' },
  { id: '6', name: 'Essential White Shirt', brand: 'H&M', category: 'Tops', price: 1599, oldPrice: 1999, tag: 'NEW', color: 'White', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900' },
  { id: '7', name: 'Retro Runner Sneakers', brand: 'NEW BALANCE', category: 'Shoes', price: 4599, oldPrice: 5299, tag: 'TRENDING', color: 'Cream', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=900' },
  { id: '8', name: 'Premium Crossbody Bag', brand: 'GUESS', category: 'Accessories', price: 2499, oldPrice: 3199, tag: 'LIMITED', color: 'Brown', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900' },
  { id: '9', name: 'Lyocl and Cotton Relaxed', brand: 'ZARA', category: 'Shirts', price: 2499, oldPrice: 5999, tag: 'HOT PICK', color: 'Grey', image: 'https://images.unsplash.com/photo-1681991724832-56e4ccc04415?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: '10', name: 'Messi ZNE Hoodie', brand: 'ADIDAS', category: 'Shirts', price: 1599, oldPrice: 2999, tag: 'Top Class', color: 'Black', image: 'https://images.unsplash.com/photo-1614231125961-38323d6c485b?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: '11', name: 'SAUVAGE Eau de perfume', brand: 'DIOR', category: 'Perfume', price: 7999, oldPrice: 10999, tag: 'eau de parfum', color: 'Black', image: 'https://images.unsplash.com/photo-1698877577733-65ae7dee328c?q=80&w=663&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: '12', name: 'The 740', brand: 'NEW BALANCE', category: 'Shoes', price: 9999, oldPrice: 12999, tag: 'Unisex LifeStyle', color: 'Black', image: 'https://images.unsplash.com/photo-1738951878739-577f96a00861?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
];

export const CATEGORIES = ['All', 'Tops', 'Bottoms', 'Shoes', 'Outerwear', 'Accessories', 'Perfume'] as const;
export const BRANDS = ['NIKE', 'ADIDAS', 'ZARA', 'PUMA', 'LEVI’S', 'H&M', 'GUESS', 'NEW BALANCE', 'Louis Vuitton', 'Dior', 'Gucci'] as const;