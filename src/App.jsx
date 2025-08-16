import { db } from './config/firebase';
import './App.css'
import { addDoc, collection, doc, getDocs } from "firebase/firestore"; 
import { useEffect, useState } from 'react';

function App() {

  const [usuarios,setusuario] = useState([]); 
  const [nuevo_usuario,setnuevo_usuario] = useState([]);

  const obtener_cancion = async () => {
    try
    {
      const querysnapshot = await getDocs(collection(db,"canciones"));
      const docs = querysnapshot.docs.map((doc) => ({
        id:doc.id,
        ...doc.data(),
      }));
      setusuario(docs);
    }catch(error)
    {
      console.error("error al odtener cancion: " + error)
    }
  }

  const agregarcancion = async () => {
    if(nuevo_usuario.trim() === "") return;
    try{
      await addDoc(collection(db,"canciones"), {estilo:nuevo_usuario});
      setnuevo_usuario("");
      obtener_cancion();
    }catch(error)
    {
      console.error("Error  al agregar cancion: " + error)
    }
  }

  useEffect(()=> {
    obtener_cancion()
  },[])


  return (
    <div style={{padding:"200px"}}>
      <h1>Canciones</h1>

      <input type="text" onChange={(e) => setnuevo_usuario(e.target.value)} />
      <button onClick={agregarcancion}>Agregar</button>

      <ul>
        {usuarios.map((usuarios)=> (
          <div key={usuarios.id}>
            <li>{usuarios.estilo}</li>
          </div>
        ))}
      </ul>

    </div>
  )
}

export default App
