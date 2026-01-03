export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Brunch Favorites' | 'Toasts' | 'Salads & Bowls' | 'Drinks';
  imageId: string;
  featured?: boolean;
  dietary?: ('GF' | 'V' | 'VG')[];
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageId: string;
};

export type Review = {
  name: string;
  rating: number;
  text: string;
};

export type GalleryImage = {
  id: string;
  category: 'Food' | 'Drinks' | 'Ambiance';
}
