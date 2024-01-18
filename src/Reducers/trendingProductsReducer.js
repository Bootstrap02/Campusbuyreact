//

const initstate = {
    trendingProducts : []
  }
  
  
  export const trendingProductsReducer = (state = initstate, action) => {
      if (action.type === 'SEND_TRENDING_PRODUCTS') {
          return {
              ...state,
              trendingProducts: action.trendingProducts // Concatenate the new todo to the todos array
          }
      }
  
      
      return state;
  }
  
  