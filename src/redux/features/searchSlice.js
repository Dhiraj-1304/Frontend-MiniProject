import {createSlice} from '@reduxjs/toolkit'

export const searchSlice = createSlice({
  name : "search",
  initialState : {
    query : '',
    activeTab : 'photos',
    results :[],
    loading : false,
    error : null
  },

  reducers : {
    setQuery(state,action){
      state.query = action.payload
    },

    setActiveTab(state,action){
      state.activeTab = action.payload
    },
    setResults(state,action){
      state.loading=false
      state.results = action.payload
    },
    setLoading(state){
      state.loading=true
      state.error=null
    },  
    setError(state,action){
      state.loading=false
      state.error = action.payload
    },
    clearResults(state){
      state.results=[]
    }
  }
})

export const {setQuery,
  setActiveTab, 
  setResults, 
  setLoading, 
  setError, 
  clearResults} = searchSlice.actions;
export default searchSlice.reducer;