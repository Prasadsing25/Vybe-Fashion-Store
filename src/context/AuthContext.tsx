
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiRequest } from '../services/api';

interface UserProfile {
  id: string;
  name: string;
  email: string;
}

interface AuthResponse {
  user: UserProfile;
  token: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  token: string | null;
  loading: boolean;
  wishlist: string[];
  cart: Record<string, number>;

  signUp: (name: string, email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;

  toggleWish: (id: string) => Promise<void>;
  addCart: (id: string) => Promise<void>;
  changeCart: (id: string, delta: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<Record<string, number>>({});

  useEffect(() => {
    async function restoreSession() {
      try {
        const [savedToken, savedWishlist, savedCart] =
          await Promise.all([
            AsyncStorage.getItem('vybe_token'),
            AsyncStorage.getItem('vybe_wishlist'),
            AsyncStorage.getItem('vybe_cart')
          ]);

        if (savedWishlist) {
          setWishlist(JSON.parse(savedWishlist));
        }

        if (savedCart) {
          setCart(JSON.parse(savedCart));
        }

        if (savedToken) {
          try {
            const result = await apiRequest<{ user: UserProfile }>(
              '/auth/me',
              { method: 'GET' },
              savedToken
            );

            setToken(savedToken);
            setUser(result.user);
          } catch {
            await AsyncStorage.multiRemove([
              'vybe_token',
              'vybe_user'
            ]);
          }
        }
      } catch (error) {
        console.error('Session restore error:', error);
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  const saveSession = async (result: AuthResponse) => {
    setUser(result.user);
    setToken(result.token);

    await AsyncStorage.multiSet([
      ['vybe_user', JSON.stringify(result.user)],
      ['vybe_token', result.token]
    ]);
  };

  const signUp = async (
    name: string,
    email: string,
    password: string
  ) => {
    const result = await apiRequest<AuthResponse>(
      '/auth/register',
      {
        method: 'POST',
        body: JSON.stringify({
          name,
          email: email.trim().toLowerCase(),
          password
        })
      }
    );

    await saveSession(result);
  };

  const signIn = async (email: string, password: string) => {
    const result = await apiRequest<AuthResponse>(
      '/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password
        })
      }
    );

    await saveSession(result);
  };

  const logout = async () => {
    setUser(null);
    setToken(null);

    await AsyncStorage.multiRemove([
      'vybe_user',
      'vybe_token'
    ]);
  };

  const toggleWish = async (id: string) => {
    const next = wishlist.includes(id)
      ? wishlist.filter(x => x !== id)
      : [...wishlist, id];

    setWishlist(next);
    await AsyncStorage.setItem(
      'vybe_wishlist',
      JSON.stringify(next)
    );
  };

  const addCart = async (id: string) => {
    const next = {
      ...cart,
      [id]: (cart[id] || 0) + 1
    };

    setCart(next);
    await AsyncStorage.setItem(
      'vybe_cart',
      JSON.stringify(next)
    );
  };

  const changeCart = async (id: string, delta: number) => {
    const next = { ...cart };
    next[id] = (next[id] || 0) + delta;

    if (next[id] <= 0) {
      delete next[id];
    }

    setCart(next);
    await AsyncStorage.setItem(
      'vybe_cart',
      JSON.stringify(next)
    );
  };

  const clearCart = async () => {
    setCart({});
    await AsyncStorage.setItem('vybe_cart', '{}');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        wishlist,
        cart,
        signUp,
        signIn,
        logout,
        toggleWish,
        addCart,
        changeCart,
        clearCart
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
