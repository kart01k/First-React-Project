import { Bookmark } from 'lucide-react'

const Card = ({ img, companyName, role, hourlyRate, tags, city, datePosted }) => {
  return (
    <div className="job-card">
      <div className="job-card__header">
        <img className="company-logo" src={img} alt={`${companyName} logo`} />
        <button className="job-card__saved" type="button" aria-label="Saved job">
          Saved <Bookmark size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="job-card__details">
        <div className="job-card__company">
          <span>{companyName}</span>
          <span className="job-card__posted">{datePosted}</span>
        </div>
        <h2 className="job-card__title">{role}</h2>
        <div className="job-card__tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      <div className="job-card__footer">
        <div className="job-card__compensation">
          <strong>{hourlyRate}</strong>
          <span>{city}</span>
        </div>
        <button className="job-card__apply" type="button">Apply now</button>
      </div>
    </div>
  )
}

export default Card