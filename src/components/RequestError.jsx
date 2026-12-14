function RequestError({ children, onRetry }) {
  return (
    <div className="notice notice-error" role="alert">
      <p>{children}</p>
      <button type="button" className="button" onClick={onRetry}>
        Reintentar
      </button>
    </div>
  )
}

export default RequestError
