type Props = {
  params: Promise<{
    id: number;
  }>;
};

interface Post{
    userId:number;
    id:number;
    title:string;
    body:string;
}


export default async function UserPage({ params }: Props) {
  const { id } = await params;
    const res=await fetch('https://jsonplaceholder.typicode.com/posts?userId='+id)
    const posts:Post[]= await res.json();

  return (
    <table>
        <thead>
            <tr>
                <th  className="border border-black p-2">ID</th>
                <th  className="border border-black p-2">Title</th>
                <th  className="border border-black p-2">Body</th>
             </tr>
        </thead>

        <tbody>      
            {posts.map((posts)=>
            (<tr key={posts.id}>
              <td  className="border border-black p-2">{posts.id }</td>
              <td  className="border border-black p-2">{posts.title}</td>
              <td  className="border border-black p-2">{posts.body}</td>      
            </tr>)
           )}
        </tbody>
    </table>
  );
}
