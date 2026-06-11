import { Link } from 'react-router-dom'

function SectionHeading({ eyebrow, title, aside, asideTo }) {
  return (
    <div className="mb-12 flex flex-col gap-5 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="eyebrow mb-4">{eyebrow}</span>
        <h2 className="display-em m-0 font-display text-[clamp(30px,4vw,44px)] font-medium leading-tight text-ivory">
          {title}
        </h2>
      </div>
      {aside && asideTo && (
        <Link to={asideTo} className="link-arrow shrink-0 pb-1">
          {aside} <span className="btn-arrow">&rarr;</span>
        </Link>
      )}
    </div>
  )
}

export default SectionHeading
