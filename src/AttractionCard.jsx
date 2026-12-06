function AttractionCard({
  title,
  image,
  imageAlt,
  description,
  location,
  hours,
  cost,
  pets,
  link,
  onAdd,
  isAdded,
}) {
  return (
    <article>
      <h2>{title}</h2>
      <img src={image} alt={imageAlt} />
      <p>{description}</p>
      <ul>
        <li>Location: {location}</li>
        <li>Hours: {hours}</li>
        <li>Cost: {cost}</li>
        <li>Pet friendly: {pets}</li>
      </ul>
      <div className="trip-actions">
        <a href={link} aria-label={`Learn more about ${title}`}>
          Learn more
        </a>
        <button
          onClick={() => onAdd(title)}
          disabled={isAdded}
          aria-label={
            isAdded ? `${title} added to my trip` : `Add ${title} to my trip`
          }
        >
          {isAdded ? "Added!" : "Add to my trip"}
        </button>
      </div>
    </article>
  );
}
export default AttractionCard;
