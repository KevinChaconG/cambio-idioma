import React from 'react'
import { Palabras } from '../Models/Palabras'
import { PalabrasProps } from '../Models/PalabrasProps'

export default function IdiomaES({listaPalabras}:PalabrasProps){
  return (
  <div>

    <h1>Animales</h1>

    <table className='table'>
      <thead>
        <th>Animal</th>
      </thead>

      <tbody>
        {
          listaPalabras.map((item:Palabras)=>(
            <tr key={item.idiomaES}>
              <td>{item.idiomaES}</td>
            </tr>
          ))
        }
      </tbody>

    </table>



  </div>
  )
}
