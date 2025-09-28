import { useState } from 'react'
import './App.css'


import { Form } from './Form'
import { Card } from './Card'

function App() {
  const [users, setUsers] = useState([{
    id: 1,
    name: "Rodolfo",
    idade: 33,
    email: "rod@gmail.com"
  },

  {
    id: 2,
    name: "Aline",
    idade: 28,
    email: "aline@gmail.com"
  },

  {
    id: 3,
    name: "Lucas",
    idade: 19,
    email: "lucas@gmail.com"
  },

  {
    id: 4,
    name: "Luana",
    idade: 13,
    email: "luana@gmail.com"
  }
  ])

  function Adicionar(valueNome, valueIdade, valueEmail) {
    const newid = users.length + 1
    const newUser = {
      id: newid,
      name: valueNome,
      idade: valueIdade,
      email: valueEmail
    }
    setUsers([...users, newUser])
  }

  function Deletar(index){
    const newUsers = users.filter((user, userIndex) => {
      return index !== userIndex
    }
    )
    setUsers(newUsers);
  }

  return (
    <div className="container">
      <Form Adicionar={Adicionar} />
      <div className="cards">
        {
          users.map((user, index) => (
            <Card index={index} key={user.id} user={user} Deletar={Deletar}/>
          ))
        }
      </div>
    </div>
  )
}

export default App
