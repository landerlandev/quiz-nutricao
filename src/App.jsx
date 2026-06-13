import { useState } from 'react'
import './App.css'

const perguntas = [
  {
    texto: 'Qual destes alimentos contém mais fibras?',
    opcoes: ['Pão integral', 'Chocolate', 'Refrigerante', 'Pirulito'],
    respostaCorreta: 'Pão integral'
  },
  {
    texto: 'O que caracteriza um alimento ultraprocessado?',
    opcoes: [
      'Ser produzido apenas industrialmente',
      'Conter muitos nutrientes naturais',
      'Passar por diversas etapas industriais e possuir aditivos',
      'Ter origem vegetal'
    ],
    respostaCorreta: 'Passar por diversas etapas industriais e possuir aditivos'
  },
  {
    texto: 'Qual destas gorduras é considerada mais benéfica para o coração?',
    opcoes: [
      'Gordura trans',
      'Gordura saturada',
      'Gordura hidrogenada',
      'Gordura monoinsaturada'
    ],
    respostaCorreta: 'Gordura monoinsaturada'
  },
  {
    texto: 'Verdadeiro ou falso: “Suco detox limpa toxinas do corpo.”',
    opcoes: ['Verdadeiro', 'Falso'],
    respostaCorreta: 'Falso'
  },
  {
    texto: 'Qual a principal função das proteínas no corpo humano?',
    opcoes: [
      'Fornecer energia imediata',
      'Construir e reparar tecidos',
      'Armazenar gordura',
      'Regular o metabolismo'
    ],
    respostaCorreta: 'Construir e reparar tecidos'
  },
  {
    texto: 'O consumo excessivo de gordura trans está relacionado principalmente a:',
    opcoes: [
      'Melhora da imunidade',
      'Redução do colesterol LDL',
      'Aumento do risco cardiovascular',
      'Ganho de massa muscular'
    ],
    respostaCorreta: 'Aumento do risco cardiovascular'
  },
  {
    texto: 'Qual vitamina é essencial para a saúde dos ossos?',
    opcoes: ['Vitamina C', 'Vitamina D', 'Vitamina B12', 'Vitamina A'],
    respostaCorreta: 'Vitamina D'
  },
  {
    texto: 'Qual a principal fonte de energia para o corpo humano?',
    opcoes: ['Proteínas', 'Vitaminas', 'Carboidratos', 'Minerais'],
    respostaCorreta: 'Carboidratos'
  },
  {
    texto: 'O que é um alimento ultraprocessado?',
    opcoes: [
      'Um alimento natural consumido sem alterações, como frutas e verduras.',
      'Um alimento produzido industrialmente com muitos ingredientes, aditivos químicos e pouco alimento in natura.',
      'Um alimento preparado em casa utilizando ingredientes frescos.',
      'Um alimento minimamente processado, como arroz e feijão embalados.'
    ],
    respostaCorreta:
      'Um alimento produzido industrialmente com muitos ingredientes, aditivos químicos e pouco alimento in natura.'
  },
  {
    texto: 'Por que é importante consumir frutas e verduras?',
    opcoes: [
      'Porque possuem vitaminas e minerais importantes para o corpo',
      'Porque substituem a água',
      'Porque têm muito açúcar',
      'Porque não possuem nutrientes'
    ],
    respostaCorreta: 'Porque possuem vitaminas e minerais importantes para o corpo'
  }
]

function App() {
  const [tela, setTela] = useState('inicio')
  const [perguntaAtual, setPerguntaAtual] = useState(0)
  const [respostas, setRespostas] = useState([])

  const pergunta = perguntas[perguntaAtual]

  function iniciarPesquisa() {
    setTela('questionario')
  }

  function responder(opcao) {
    const novasRespostas = [...respostas]
    novasRespostas[perguntaAtual] = opcao
    setRespostas(novasRespostas)

    if (perguntaAtual < perguntas.length - 1) {
      setPerguntaAtual(perguntaAtual + 1)
    } else {
      setTela('resultado')
    }
  }

  function voltar() {
    if (perguntaAtual > 0) {
      setPerguntaAtual(perguntaAtual - 1)
    } else {
      setTela('inicio')
    }
  }

  function reiniciar() {
    setTela('inicio')
    setPerguntaAtual(0)
    setRespostas([])
  }

  const acertos = respostas.filter(
    (resposta, index) => resposta === perguntas[index].respostaCorreta
  ).length

  return (
    <main className="container">
      {tela === 'inicio' && (
        <section className="card">
          <h1>Quiz de Nutrição</h1>
          <p>
            Teste seus conhecimentos sobre alimentação, nutrientes e hábitos
            saudáveis.
          </p>

          <button onClick={iniciarPesquisa}>Iniciar Quiz</button>
        </section>
      )}

      {tela === 'questionario' && (
        <section className="card">
          <p className="progresso">
            Pergunta {perguntaAtual + 1} de {perguntas.length}
          </p>

          <h2>{pergunta.texto}</h2>

          <div className="opcoes">
            {pergunta.opcoes.map((opcao) => (
              <button key={opcao} onClick={() => responder(opcao)}>
                {opcao}
              </button>
            ))}
          </div>

          <button className="botao-secundario" onClick={voltar}>
            Voltar
          </button>
        </section>
      )}

      {tela === 'resultado' && (
        <section className="card">
          <h1>Resultado Final</h1>

          <p className="resultado">
            Você acertou {acertos} de {perguntas.length} perguntas.
          </p>

          <ul className="resumo">
            {perguntas.map((pergunta, index) => (
              <li key={index}>
                <strong>{index + 1}. {pergunta.texto}</strong>
                <br />
                Sua resposta: {respostas[index]}
                <br />
                Resposta correta: {pergunta.respostaCorreta}
              </li>
            ))}
          </ul>

          <button onClick={reiniciar}>Responder Novamente</button>
        </section>
      )}
    </main>
  )
}

export default App