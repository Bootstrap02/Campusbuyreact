//

const initstate = {
    university : {
        label: "University of Benin, Benin-city",
        value: "University of Benin, Benin-city"}
                  }
  
  
  export const universityReducer = (state = initstate, action) => {
      if (action.type === 'CHANGE_UNIVERSITY') {
          return {
              state,
              university: action.university // Concatenate the new todo to the todos array
          }
      }
  
      
      return state;
  }
  
  