import { useState } from "react"

export function Form(props) {

  const { Adicionar } = props
  const [valueNome, setValueNome] = useState("");
  const [valueIdade, setValueIdade] = useState("");
  const [valueEmail, setValueEmail] = useState("");

  function PegarNome(event) {
    setValueNome(event.target.value)
  }

  function PegarIdade(event) {
    setValueIdade(event.target.value)
  }

  function PegarEmail(event) {
    setValueEmail(event.target.value)
  }

  return (
    <form>
      <h1>Cadastro de Usuários</h1>
      <input value={valueNome} name='nome' type="text" placeholder="Nome" onChange={PegarNome}
      />
      <input value={valueIdade} name='idade' type="number" placeholder="Idade" onChange={PegarIdade} />
      <input value={valueEmail} name='mail' type="email" placeholder="Email" onChange={PegarEmail} />
      <button onClick={() => {
        Adicionar(valueNome, valueIdade, valueEmail)
        setValueNome("")
        setValueIdade("")
        setValueEmail("")
      }} type='button'>Cadastrar</button>
    </form>
  )
}