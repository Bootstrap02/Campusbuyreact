//

const initstate = {
    categories : []
  }
  
  
  export const categoriesReducer = (state = initstate, action) => {
      if (action.type === 'SEND_CATEGORIES') {
          return {
              ...state,
              categories: action.categories // Concatenate the new todo to the todos array
          }
      }
  
      
      return state;
  }
  
  
  
  
  
  