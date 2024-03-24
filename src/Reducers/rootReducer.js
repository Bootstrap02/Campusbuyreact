import { combineReducers } from 'redux';
import {categoryReducer} from './categoryReducer';
import {activePageReducer} from './activePageReducer';
import {productsDropdownReducer} from './productsDropdownReducer'
import {editProductsDropdownReducer} from './editProductsDropdownReducer'
import {productToggleReducer} from './productToggleReducer';
import {editProductToggleReducer} from './editProductToggleReducer';
import {newProductReducer} from './newProductReducer';
import {searchKeywordReducer} from './searchKeywordReducer';
import {EditProductReducer} from './EditProductReducer';
import {conversationIdReducer} from './conversationIdReducer';
const rootReducer = combineReducers({
    category: categoryReducer,
    activePage: activePageReducer,
    productDropdown: productsDropdownReducer,
    editProductDropdown: editProductsDropdownReducer,
    editProductToggle: editProductToggleReducer,
    productToggle: productToggleReducer,
    newProduct: newProductReducer,
    editProduct: EditProductReducer,
    conversationId: conversationIdReducer,
    searchKeyword: searchKeywordReducer,
});

export default rootReducer