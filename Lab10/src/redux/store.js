
import { legacy_createStore } from 'redux';
import cartReducer from './reducers';

const store = legacy_createStore(cartReducer);

export default store;