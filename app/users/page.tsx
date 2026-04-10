
'use client'
import ViewPostsButton from '../components/ViewPostsButton';
import SearchButton from '../components/SearchButton';
import { useEffect, useState } from 'react';



interface User{
    id:number;
    name:string;
    email:string;
    company:Company;
}

interface Company{
    name:string;
}


const Users = () => {
    const [ userData, setUserData ] = useState<User[]>([]);
    
    const handleSearch = (value: string) => {
        const tempUserData = [...userData];
        
        var temp = tempUserData
        .filter(x => x.name.includes(value) 
            ||  x.email.includes(value));

        setUserData(temp);
    }

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then((res) => res.json())
        .then((data) => setUserData(data))
    }, []);

  return (
    <>
    <SearchButton handleSearch={handleSearch}  />
    <table>
        <thead>
            <tr>
                <th  className="border border-black p-2">Name</th>
                <th  className="border border-black p-2">Email</th>
                <th  className="border border-black p-2">CompanyName</th>
                <th  className="border border-black p-2">Action</th>

             </tr>
        </thead>
        <tbody>
        
            {userData.map((user)=>
            (<tr key={user.id}>
              <td  className="border border-black p-2">{user.name }</td>
              <td  className="border border-black p-2">{user.email}</td>
              <td  className="border border-black p-2">{user.company.name}</td>
              <td  className="border border-black p-2">
                <ViewPostsButton id={user.id} />
              </td>
            </tr>)
           )}
        </tbody>
    </table>
    </>
  );
}


export default Users