import './App.css'

function App() {
  const params = new URLSearchParams(window.location.search)
  const randomNum = Math.floor(Math.random() * 100000)
  const testUrl = `${window.location.pathname}?test=${randomNum}`

  return (
    <section id="center">
      {params.size > 0 ? (
        <div className="query-params">
          <p className="query-params-heading">Query string parameters:</p>
          <ul className="query-params-list">
            {Array.from(params.entries()).map(([key, value]) => (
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
    </section>
  )
}

export default App
