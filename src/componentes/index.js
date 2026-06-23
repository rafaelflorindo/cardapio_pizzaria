import './index.css'

import Prato1 from "./prato1.jpeg"
const lista = [
    {
        "titulo": "Prato Feito",
        "descricao": "Arroz, Feijão, Farofa, Bife de Alcatra com Batata e Bacon",
        "preco": 25.00,
        "categoria": "pratos"
    },
    {
        "titulo": "Prato Combo",
        "descricao": "Arroz, Feijão, Farofa, Bife de Alcatra com Batata e Bacon",
        "preco": 25.00,
        "categoria": "lanche"
    }
]
function Cardapio() {
    return (
        <section className='cardapio'>
            <header className='cardapio_header'>
                <h1>Cardapio</h1>
            </header>
            <div className='cardapio_content'>
                <div className='cardapio_lista'>
                    <h2>Pratos</h2>        
                    {
                        lista.map((item, index) => (
                            <article key={index}>
                                <div><img src={Prato1} /></div>
                                <div>
                                    <h3>{item.titulo}</h3>
                                    <p>{item.descricao}</p>
                                </div>
                                <div><p>R$ {item.preco}</p></div>
                            </article>
                            )
                        )
                    }
                </div>
            </div>
        </section>
    )
}

export default Cardapio;