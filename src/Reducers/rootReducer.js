import { combineReducers } from 'redux';
import {schoolsReducer} from './schoolsReducer';
import {categoriesReducer} from './categoriesReducer';
import {categoryReducer} from './categoryReducer';
import {activePageReducer} from './activePageReducer';
import {userTokenReducer} from './userTokenReducer';
import {productsDetailsReducer} from './productsDetailsReducer';
import {productsDropdownReducer} from './productsDropdownReducer'
import {sellerDetailsReducer} from './sellerDetailsReducer';
import {productToggleReducer} from './productToggleReducer';


const rootReducer = combineReducers({
    schools: schoolsReducer,
   categories:categoriesReducer,
    category: categoryReducer,
    activePage: activePageReducer,
    userToken: userTokenReducer,
    productDetails: productsDetailsReducer,
    sellerDetails: sellerDetailsReducer,
    productDropdown: productsDropdownReducer,
    productToggle: productToggleReducer,
});

export default rootReducer