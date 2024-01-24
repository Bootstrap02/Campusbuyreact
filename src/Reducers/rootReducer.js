import { combineReducers } from 'redux';
import {categoryReducer} from './categoryReducer';
import {activePageReducer} from './activePageReducer';
import {productsDropdownReducer} from './productsDropdownReducer'
import {productToggleReducer} from './productToggleReducer';
import {newProductReducer} from './newProductReducer';
import {searchKeywordReducer} from './searchKeywordReducer';

const rootReducer = combineReducers({
    category: categoryReducer,
    activePage: activePageReducer,
    productDropdown: productsDropdownReducer,
    productToggle: productToggleReducer,
    newProduct: newProductReducer,
    searchKeyword: searchKeywordReducer,
});

export default rootReducer