// Salve em: src/features/mitos/components/MitoCard.tsx

// TODO 1: importe o tipo Mito e o useState.
// TODO 2: crie o tipo das props (o cartão recebe um mito).
// TODO 3: exporte o componente e receba a prop.

function MitoCard() {
  // TODO 4: crie um estado para a resposta escolhida (no começo, nenhuma).
  // TODO 6: troque os textos fixos abaixo pelos dados do mito.

  return (
    <article className="cartao">
      <p className="etiqueta">Mito ou fato?</p>
      <h2>Afirmação aqui</h2>

      {/* TODO 5: ao clicar, cada botão guarda a resposta no estado */}
      <div className="opcoes">
        <button type="button">Verdadeiro</button>
        <button type="button">Falso</button>
        <button type="button">Enganoso</button>
        <button type="button">Depende</button>
        <button type="button">Falta evidência</button>
      </div>

      {/* TODO 7: mostre este bloco só depois de responder,
          e diga se a pessoa acertou */}
      <section className="explicacao" aria-live="polite">
        <h3>Você acertou / errou</h3>
        <p>Explicação aqui</p>
        <h3>Por que parece verdade?</h3>
        <p>Tática aqui</p>
        <small>Fonte: ... · Revisado em ...</small>
      </section>
    </article>
  )
}
