//

const initstate = {
    editProductDropdown : []
  }
  
  
  export const editProductsDropdownReducer = (state = initstate, action) => {
      if (action.type === 'SEND_EDIT_PRODUCT_DROPDOWNS') {
          return {
              editProductDropdown: action.editProduct // Concatenate the new todo to the todos array
          }
      }
  
      
      return state;
  }
  
  
  
  
  
  