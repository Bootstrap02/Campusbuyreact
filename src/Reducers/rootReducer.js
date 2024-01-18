import { combineReducers } from 'redux';
import {categoryReducer} from './categoryReducer';
import {activePageReducer} from './activePageReducer';
import {productsDropdownReducer} from './productsDropdownReducer'
import {productToggleReducer} from './productToggleReducer';
import {newProductReducer} from './newProductReducer';
import {trendingProductsReducer} from './trendingProductsReducer';

const rootReducer = combineReducers({
    category: categoryReducer,
    activePage: activePageReducer,
    productDropdown: productsDropdownReducer,
    productToggle: productToggleReducer,
    newProduct: newProductReducer,
    trendingProducts: trendingProductsReducer,
});

export default rootReducer