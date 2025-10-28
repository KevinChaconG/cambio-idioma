'use client'
import { useState } from "react";
import styles from "./page.module.css";
import { Palabras } from "./Models/Palabras";
import IdiomaEN from "./Components/IdiomaEN";
import IdiomaES from "./Components/IdiomaES";

export default function Home() {

  const [listaPalabras, setListaPalabras] = useState<Palabras[]>([
    {idiomaES:'Perro', idiomaEN:'Dog'},
    {idiomaES:'Gato', idiomaEN:'Cat'},
    {idiomaES:'Ave', idiomaEN:'Bird'},
    {idiomaES:'Cerdo', idiomaEN:'Pig'},
    {idiomaES:'Murcielago', idiomaEN:'Bat'},
    {idiomaES:'Pez', idiomaEN:'Fish'},
    {idiomaES:'Mono', idiomaEN:'Monkey'},
    {idiomaES:'Jabalí', idiomaEN:'Boar'},
    {idiomaES:'Mapache', idiomaEN:'Raccoon'},
    {idiomaES:'Aguila', idiomaEN:'Eagle'},
  ])

  const [idioma, setIdioma] = useState<'es' | 'en'>('es')

  function cambiarES():void{
    <IdiomaES listaPalabras={listaPalabras}></IdiomaES>
  }

  function cambiarEN():void{
    <IdiomaEN listaPalabras={listaPalabras}></IdiomaEN>
  }


  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className={styles.main}>

        <div className="container">

          <h5>Bienvenido al Cambiador de Idioma / Welcome to the Language Switcher</h5>

          <button className="btn btn-warning" type="button" onClick={cambiarES}>Cambiar a Español</button>
          <button className="btn btn-danger" type="button" onClick={cambiarEN}>Switch to English</button>

        </div>
        
      </main>
    </div>
  );
}
