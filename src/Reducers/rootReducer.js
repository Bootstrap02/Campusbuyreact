import { combineReducers } from 'redux';
import {categoryReducer} from './categoryReducer';
import {activePageReducer} from './activePageReducer';
import {productsDropdownReducer} from './productsDropdownReducer'
import {editProductsDropdownReducer} from './editProductsDropdownReducer'
import {productToggleReducer} from './productToggleReducer';
import {editProductToggleReducer} from './editProductToggleReducer';
import {newProductReducer} from './newProductReducer';
import {searchKeywordReducer} from './searchKeywordReducer';
import {universityReducer} from './universityReducer';
import {EditProductReducer} from './EditProductReducer';
import {createProductReducer} from './createProductReducer';
import {createServiceReducer} from './createServiceReducer';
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
    createProduct: createProductReducer,
    createService: createServiceReducer,
    conversationId: conversationIdReducer,
    searchKeyword: searchKeywordReducer,
    university: universityReducer,
});

export default rootReducer