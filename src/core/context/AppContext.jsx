import { createContext, useContext, useReducer, useCallback } from 'react';
import { paquetes } from '../../data/paquetes.js';

/**
 * App Context - Global State Management
 * Handles: packages, cart, selected package, loading, and error states
 */
const AppContext = createContext(null);
const AppDispatchContext = createContext(null);

// Initial State
const initialState = {
  packages: paquetes || [],
  cart: {
    items: [],
    total: 0,
    itemCount: 0,
  },
  selectedPackage: null,
  isLoading: false,
  error: null,
};

// Actions
export const ACTIONS = {
  // Package Actions
  SET_PACKAGES: 'SET_PACKAGES',
  SET_SELECTED_PACKAGE: 'SET_SELECTED_PACKAGE',
  
  // Cart Actions
  ADD_TO_CART: 'ADD_TO_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  UPDATE_CART_ITEM: 'UPDATE_CART_ITEM',
  CLEAR_CART: 'CLEAR_CART',
  
  // Loading and Error
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    // Package Actions
    case ACTIONS.SET_PACKAGES:
      return {
        ...state,
        packages: action.payload,
        isLoading: false,
      };

    case ACTIONS.SET_SELECTED_PACKAGE:
      return {
        ...state,
        selectedPackage: action.payload,
      };

    // Cart Actions
    case ACTIONS.ADD_TO_CART: {
      const existingItem = state.cart.items.find((item) => item.id === action.payload.id);
      
      if (existingItem) {
        return {
          ...state,
          cart: {
            ...state.cart,
            items: state.cart.items.map((item) =>
              item.id === action.payload.id
                ? { ...item, quantity: (item.quantity || 1) + 1 }
                : item
            ),
          },
        };
      }

      return {
        ...state,
        cart: {
          items: [...state.cart.items, { ...action.payload, quantity: 1 }],
          itemCount: state.cart.itemCount + 1,
        },
      };
    }

    case ACTIONS.REMOVE_FROM_CART:
      return {
        ...state,
        cart: {
          items: state.cart.items.filter((item) => item.id !== action.payload),
          itemCount: Math.max(0, state.cart.itemCount - 1),
        },
      };

    case ACTIONS.UPDATE_CART_ITEM:
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: action.payload.quantity }
              : item
          ),
        },
      };

    case ACTIONS.CLEAR_CART:
      return {
        ...state,
        cart: initialState.cart,
      };

    // Loading and Error
    case ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    case ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };

    case ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

// Provider Component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppContext.Provider>
  );
};

// Custom Hooks for Context Usage

/**
 * Hook to access the app state
 */
export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within AppProvider');
  }
  return context;
};

/**
 * Hook to access the app dispatch
 */
export const useAppDispatch = () => {
  const context = useContext(AppDispatchContext);
  if (!context) {
    throw new Error('useAppDispatch must be used within AppProvider');
  }
  return context;
};

/**
 * Combined hook for both state and dispatch
 */
export const useApp = () => {
  return {
    ...useAppState(),
    dispatch: useAppDispatch(),
  };
};
