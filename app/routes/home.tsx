import { useEffect, useState } from "react";
import type { Route } from "./+types/home";
import axios from "axios";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export interface User  {
  id:number;
  name:string;
  bio:string;
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers= async () => {
    const res = await axios.get("http://localhost:9000/api/users");
    setUsers(res.data);
  }

  const userDelete= async (id:number) => {
    await axios.delete(`http://localhost:9000/api/users/${id}`);
    fetchUsers();
  }

  useEffect(()=> {
    fetchUsers();
  }, [])

  return <div>
    Kullanıcılar:
  <div>
    {users.map(user => (
      <div key={user.id} style={{display:"flex"}}>
        <h2>{user.name}</h2>
        <p>{user.bio}</p>
        <button type="button" onClick={() => userDelete(user.id)}>Sil</button>
      </div>
    ))}
  </div>;
  </div>
}


