import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import useDocumentTitle from '../hooks/useDocumentTitle';

/**
 * Unknown routes previously redirected silently to Home, which hides the fact
 * that a link was wrong. A real page tells the visitor what happened and gives
 * them a way onward.
 */
export default function NotFound() {
  useDocumentTitle('Page Not Found');

  return (
    <Layout>
      <section className="notfound page-main">
        <div className="notfound-inner">
          <span className="notfound-code">404</span>
          <h1>Page Not Found</h1>
          <p>The page you are looking for has moved or no longer exists.</p>
          <div className="buttons">
            <Link to="/" className="btn btn-primary">Back To Home</Link>
            <Link to="/services.html" className="btn btn-outline">Our Services</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
