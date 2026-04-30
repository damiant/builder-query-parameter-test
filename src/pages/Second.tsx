import { useSearchParams } from 'react-router-dom'
import QueryParamLink from '../components/QueryParamLink'
import '../App.css'

function Second() {
  const [searchParams] = useSearchParams()
  const params = Array.from(searchParams.entries())
  const randomNum = Math.floor(Math.random() * 100000)
  const testUrl = `${window.location.pathname}?test=${randomNum}`

  return (
    <section id="center">
      <h1 className="page-title">Second Page</h1>
      
      {params.length > 0 ? (
        <div className="query-params">
          <p className="query-params-heading">Query string parameters:</p>
          <ul className="query-params-list">
            {params.map(([key, value]) => (
              <li key={key} className="query-param-item">
                <span className="param-key">{key}</span>
                <span className="param-equals">=</span>
                <span className="param-value">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="no-params">No query string parameters in the current URL.</p>
      )}
      
      <p className="test-link-label">
        Try this URL with a random <code>test</code> param:{' '}
        <a href={testUrl} className="test-link">{window.location.origin}{testUrl}</a>
      </p>

      <div className="navigation">
        <QueryParamLink to="/first" className="nav-link">
          Go to First Page
        </QueryParamLink>
      </div>
    </section>
  )
}

export default Second
