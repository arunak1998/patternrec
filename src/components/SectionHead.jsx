// Big section number + eyebrow + chalk-written h2.
export default function SectionHead({ id, num, eyebrow, title }) {
  return (
    <header className="section-head">
      <span className="section-num" aria-hidden="true">
        {num}
      </span>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className="chalk" data-chalk>
          {title}
        </h2>
      </div>
    </header>
  )
}
