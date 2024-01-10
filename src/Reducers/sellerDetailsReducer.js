//

const initstate = {
    sellerDetails : []
  }
  
  
  export const sellerDetailsReducer = (state = initstate, action) => {
      if (action.type === 'SEND_SELLER_DETAILS') {
          return {
              sellerDetails: action.seller // Concatenate the new todo to the todos array
          }
      }
  
      
      return state;
  }
  
  
  
  
  
  