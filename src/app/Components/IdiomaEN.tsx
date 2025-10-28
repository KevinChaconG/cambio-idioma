import React from 'react'
import { Palabras } from '../Models/Palabras'
import { PalabrasProps } from '../Models/PalabrasProps'

export default function IdiomaEN({listaPalabras}:PalabrasProps) {
  
  return (

  <div>

    <h1>Animals</h1>

    <table className='table'>
      <thead>
        <th>Animal</th>
      </thead>

      <tbody>
        {
          listaPalabras.map((item:Palabras)=>(
            <tr key={item.idiomaEN}>
              <td>{item.idiomaEN}</td>
            </tr>
          ))
        }
      </tbody>

    </table>



  </div>



  )
}

