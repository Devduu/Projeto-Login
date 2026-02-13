import { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:5001"

const Register = () => {

// HOOK -useState - manipula o estado da variavel
  const [email,setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  //HOOK - useNavigate - navega entre os componentes 
  const navigate = useNavigate();

  // CRIANDO A FUNÇÃO HandleRegister

  const handleRegister =async (e)=>{
    e.preventDefault();
    try{
      const response= await axios.post(`${API_BASE}/register`,{email,senha});
      setMensagem(response.data.mensagem);
      // direciona para o login em 2 segundos
      setTimeout(()=>navigate("/",2000))
    }catch(error){
      setMensagem(error,"erro ao registrar usuario")
    }
  }
  

  return (
    <div>
      <div>
        <h2>Cadastro de usuário</h2>
        <form onSubmit={handleRegister}>
          <div>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Senha</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>
          <button>Cadastrar</button>
        </form>

         {mensagem && <p className="mt-4 text-center text-red-500">{mensagem}</p>}
        <p className="mt-4 text-center">
         Já tem uma conta? <a href="/" className="text-blue-500 hover:underline">Faça Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
