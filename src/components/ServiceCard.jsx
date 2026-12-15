import { Link, useNavigate } from 'react-router-dom';
import { WHATSAPP_URL } from '../constants';

function Actions({ className, enquiryTo, stop }) {
  return (
    <div className={className}>
      <Link to={enquiryTo} className="btn-enquiry" onClick={stop}>ENQUIRY</Link>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" onClick={stop}>WHATSAPP</a>
    </div>
  );
}

function CardImage({ photo, enquiryTo, stop }) {
  return (
    <div className="card-img-wrap">
      <div className="photo" style={{ backgroundImage: `url('${photo}')` }}></div>
      {/* Desktop only: revealed over the image on hover. */}
      <Actions className="card-hover-overlay" enquiryTo={enquiryTo} stop={stop} />
    </div>
  );
}

function CardTop({ icon, title, linkTo, stop, children }) {
  return (
    <div className="service-top">
      {icon && <img src={icon} className="service-svg" alt={`${title} Icon`} loading="lazy" decoding="async" />}
      <h3>{linkTo ? <Link to={linkTo} onClick={stop}>{title}</Link> : title}</h3>
      <p>{children}</p>
    </div>
  );
}

/**
 * topFirst + linkTo together reproduce the services.html hub cards,
 * where the whole card navigates and the action links stop propagation.
 *
 * The actions exist twice by design:
 *  - `.card-hover-overlay` sits inside the image and is revealed on hover,
 *    which only pointer devices can do.
 *  - `.card-actions` is a normal row at the foot of the card, shown only on
 *    touch. Overlaying buttons on a ~110px tall image hid the product, so on
 *    touch they sit below it instead. CSS shows exactly one of the two.
 */
export default function ServiceCard({ photo, icon, title, children, topFirst = false, linkTo, enquiryTo }) {
  const navigate = useNavigate();
  const stop = linkTo ? (e) => e.stopPropagation() : undefined;
  const enquiryDestination = enquiryTo ?? '/enquiry.html';
  const heading = <CardTop icon={icon} title={title} linkTo={enquiryTo} stop={stop}>{children}</CardTop>;
  const image = <CardImage photo={photo} enquiryTo={enquiryDestination} stop={stop} />;

  const card = (
    <>
      {topFirst && heading}
      {image}
      {!topFirst && heading}
      <Actions className="card-actions" enquiryTo={enquiryDestination} stop={stop} />
    </>
  );

  if (linkTo) {
    return (
      <article className="service-card" style={{ cursor: 'pointer' }} onClick={() => navigate(linkTo)}>
        {card}
      </article>
    );
  }

  return <article className="service-card">{card}</article>;
}
