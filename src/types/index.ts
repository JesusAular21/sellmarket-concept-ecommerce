export type UserRole = 'customer' | 'vendor' | 'admin';

export interface User{
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
}

export interface Store {
    id: string;
    name: string;
    description: string;
    logo: string;
    banner: string;
    ownerId: string;
}

export interface Product {
    id: string;
    storeId: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
    id: string;
    userId: string;
    items: CartItem[];
    total: number;
    status: 'pending' | 'completed' | 'cancelled';
    createdAt: string;
}

