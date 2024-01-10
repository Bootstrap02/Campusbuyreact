//

const initstate = {
    productDetails : []
  }
  
  
  export const productsDetailsReducer = (state = initstate, action) => {
      if (action.type === 'SEND_PRODUCT_TEXTS') {
          return {
              productDetails: action.product // Concatenate the new todo to the todos array
          }
      }
  
      
      return state;
  }
  
  
  
  
  
  