//

const initstate = {
   editProduct : {}
  }
  
  
  export const EditProductReducer = (state = initstate, action) => {
      if (action.type === 'EDIT_PRODUCT_FORM') {
          return {
             editProduct: action.editProduct // Concatenate the new todo to the todos array
          }
      }
  
      
      return state;
  }
  
  
  
  
  
  