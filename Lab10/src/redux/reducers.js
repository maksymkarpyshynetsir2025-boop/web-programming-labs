
import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
} from './actions';


const savedCart = localStorage.getItem('cart');

const initialState = {
  cart: savedCart ? JSON.parse(savedCart) : [],
};


const cartReducer = (state = initialState, action) => {
  let newState;

  switch (action.type) {
    case ADD_TO_CART: {
      const { insect, selectedStats } = action.payload;

      
      const existingItem = state.cart.find(
        (item) =>
          item.id === insect.id &&
          item.selectedStats.power === selectedStats.power &&
          item.selectedStats.speed === selectedStats.speed &&
          item.selectedStats.endurance === selectedStats.endurance
      );

      if (existingItem) {
        newState = {
          ...state,
          cart: state.cart.map((item) =>
            item.cartItemId === existingItem.cartItemId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        newState = {
          ...state,
          cart: [
            ...state.cart,
            {
              cartItemId: `${insect.id}-${Date.now()}-${Math.random()}`,
              ...insect,
              selectedStats: { ...selectedStats },
              quantity: 1,
            },
          ],
        };
      }
      break;
    }

    
    case REMOVE_FROM_CART:
      newState = {
        ...state,
        cart: state.cart.filter(
          (item) => item.cartItemId !== action.payload
        ),
      };
      break;

    
    case INCREASE_QUANTITY:
      newState = {
        ...state,
        cart: state.cart.map((item) =>
          item.cartItemId === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };
      break;

    
    case DECREASE_QUANTITY:
      newState = {
        ...state,
        cart: state.cart
          .map((item) =>
            item.cartItemId === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };
      break;

    default:
      return state;
  }

  
  localStorage.setItem('cart', JSON.stringify(newState.cart));

  return newState;
};

export default cartReducer;
