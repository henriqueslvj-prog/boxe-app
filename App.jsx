import { useState, useEffect } from "react";

const treinoData = {
  A: {
    nome: "Técnica",
    blocos: [
      { titulo: "Shadowboxing", itens: ["Base", "Jab", "Combinações", "Defesa"] },
      { titulo: "Saco", itens: ["Jab", "1-2", "Combos", "Corpo"] }
    ]
  },
  B: {
    nome: "Força",
    blocos: [
      { titulo: "Flexões", itens: ["4x15"] },
      { titulo: "Agachamento", itens: ["4x25"] }
    ]
  },
  C: {
    nome: "Resistência",
    blocos: [
      { titulo: "Saco", itens: ["Rounds longos"] }
    ]
  },
  D: {
    nome: "Explosão",
    blocos: [
      { titulo: "HIIT", itens: ["Burpee", "Sprint"] }
    ]
  }
};

export default function App() {
  const [treino, setTreino] = useState(null);

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: 20 }}>
      {!treino ? (
        <>
          <h1>Boxe App</h1>
          {Object.keys(treinoData).map(t => (
            <button
              key={t}
              onClick={() => setTreino(t)}
              style={{ display: "block", margin: 10, padding: 10 }}
            >
              Treino {t} - {treinoData[t].nome}
            </button>
          ))}
        </>
      ) : (
        <>
          <button onClick={() => setTreino(null)}>← Voltar</button>
          <h2>Treino {treino}</h2>

          {treinoData[treino].blocos.map((b, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <h3>{b.titulo}</h3>
              <ul>
                {b.itens.map((e, j) => (
                  <li key={j}>{e}</li>
                ))}
              </ul>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
