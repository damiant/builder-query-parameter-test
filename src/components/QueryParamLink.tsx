import { Link, useSearchParams } from 'react-router-dom'

interface QueryParamLinkProps {
  to: string
  children: React.ReactNode
  className?: string
}

function QueryParamLink({ to, children, className }: QueryParamLinkProps) {
  const [searchParams] = useSearchParams()
  const queryString = searchParams.toString()
  const fullPath = queryString ? `${to}?${queryString}` : to

  return (
    <Link to={fullPath} className={className}>
      {children}
    </Link>
  )
}

export default QueryParamLink
