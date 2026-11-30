import './visit-sections.css'

export function VisitSteps() {
  return (
    <section className="shell section visit-steps" id="visit" aria-labelledby="visit-title">
      <h2 id="visit-title">Как проходит визит</h2>
      <ol>
        <li>
          <h3>Выбери услугу</h3>
          <p>Посмотри <a href="#services">услуги и цены</a>. Если сомневаешься, опиши, какой результат хочешь получить.</p>
        </li>
        <li>
          <h3>Согласуй время</h3>
          <p>Открой окно записи или выбери <a href="#contacts">способ связи</a>. Время визита подтверждается в переписке.</p>
        </li>
        <li>
          <h3>Приходи на стрижку</h3>
          <p>Покажи референс или расскажи, как обычно укладываешь волосы. Это поможет подобрать форму.</p>
        </li>
      </ol>
    </section>
  )
}

const questions = [
  {
    question: 'Нужно ли записываться заранее?',
    answer: 'Лучше заранее согласовать время в переписке. В демоверсии окно записи знакомит со сценарием визита.',
  },
  {
    question: 'Сколько длится стрижка?',
    answer: 'Это зависит от длины волос и выбранной услуги. Уточни длительность при записи, если планируешь другие дела после визита.',
  },
  {
    question: 'Можно ли выбрать мастера?',
    answer: 'Предпочтение можно указать при записи и уточнить свободное время. В этой демоверсии список мастеров пока не заполнен.',
  },
  {
    question: 'Какие способы оплаты доступны?',
    answer: 'Способы оплаты пока не указаны. Уточни их при согласовании визита.',
  },
]

export function Faq() {
  return (
    <section className="questions" id="faq" aria-labelledby="faq-title">
      <div className="shell spread question-layout">
        <h2 id="faq-title">Частые вопросы</h2>
        <div className="question-list">
          {questions.map(({ question, answer }) => (
            <details key={question} name="visit-faq">
              <summary>{question}</summary>
              <div><p>{answer}</p></div>
            </details>
          ))}
          <p className="question-note">Демонстрационные вопросы</p>
        </div>
      </div>
    </section>
  )
}
