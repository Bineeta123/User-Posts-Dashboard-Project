'use client'
import React, { useState } from 'react'


type Props = {
  handleSearch: (value: string) => void;
};

const SearchButton = (props:Props) => { 
  const { handleSearch } = props;
  const [searchText, setSearchText] = useState<string>('');

  const handleSearchText = (event:any) => {
    const {value,name} = event.target;

    if (name == "search"){
      setSearchText(value);
    }
  }

  return (
    <div>
      <input
      type="text"
      name="search"
      placeholder={"Search users..."}
      value={searchText}
      onChange={handleSearchText}
      style={{
        flex: 1,            
        padding: "8px",
        border: "1px solid black",
    }}
    />

     <button 
      type="button" 
      style={{cursor:'pointer', backgroundColor:'blue',color:'white', padding:'8px 16px'}}
      onClick={() => {handleSearch(searchText);}}>
      Search
      </button>
    </div>
    
  
  )
}


export default SearchButton