function Home(){
    return(
        <div className="Home">

        <section className='hero'>
        <h1>Bienvenido a mi aplicación web</h1>
        <p>
          Esta aplicación fue creada con React y Visual Studio Code.
        </p>

        <button>Comenzar</button>
      </section>

      <section className='cards'>
        <div className='card'>
          <h3>Diseño Moderno</h3>
          <p>Una interfaz limpia y organizada.</p>
        </div>

        <div className='card'>
          <h3>React</h3>
          <p>Desarrollado con componentes reutilizables.</p>
           </div>

        <div className='card'>
          <h3>Fácil de Usar</h3>
          <p>Navegación simple para el usuario.</p>
        </div>
      </section>
    </div>
  )
}

export default Home