import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QTY,
  DECREASE_QTY,
  CLEAR_CART,
} from "../Type/CartType";

const STORAGE_KEY = "cartItems";

const loadCartItems = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveCartItems = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage write errors (e.g., private mode or quota exceeded)
  }
};

const initialState = {
  cartItems: loadCartItems(),
};

export const CartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const existingItem = state.cartItems.find(
        (item) => item.id === action.payload.id,
      );

      const updatedItems = existingItem
        ? state.cartItems.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...state.cartItems, { ...action.payload, quantity: 1 }];

      saveCartItems(updatedItems);
      return {
        ...state,
        cartItems: updatedItems,
      };
    }

    case REMOVE_FROM_CART: {
      const updatedItems = state.cartItems.filter(
        (item) => item.id !== action.payload,
      );
      saveCartItems(updatedItems);
      return {
        ...state,
        cartItems: updatedItems,
      };
    }

    case INCREASE_QTY: {
      const updatedItems = state.cartItems.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
      saveCartItems(updatedItems);
      return {
        ...state,
        cartItems: updatedItems,
      };
    }

    case DECREASE_QTY: {
      const updatedItems = state.cartItems
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0);
      saveCartItems(updatedItems);
      return {
        ...state,
        cartItems: updatedItems,
      };
    }
    case CLEAR_CART: {
      saveCartItems([]);
      return {
        ...state,
        cartItems: [],
      };
    }

    default:
      return state;
  }
};
