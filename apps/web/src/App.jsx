import { useCallback, useEffect, useState } from 'react'
import './App.css'

function App() {
  const [health, setHealth] = useState({ status: 'checking', service: 'CodeConnect.Api' })
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')
  const [author, setAuthor] = useState('')
  const [tagsInput, setTagsInput] = useState('')

  const fetchDashboard = useCallback(async () => {
    const [healthRes, postsRes] = await Promise.all([
      fetch('/api/health'),
      fetch('/api/posts'),
    ])

    if (!healthRes.ok || !postsRes.ok) {
      throw new Error('Falha ao consultar a API .NET.')
    }

    const [healthData, postsData] = await Promise.all([
      healthRes.json(),
      postsRes.json(),
    ])

    return { healthData, postsData }
  }, [])

  const loadData = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const { healthData, postsData } = await fetchDashboard()
      setHealth(healthData)
      setPosts(postsData)
    } catch {
      setHealth({ status: 'offline', service: 'CodeConnect.Api' })
      setError('Não foi possível conectar ao backend C# (.NET). Execute "npm run dev" na raiz do monorepo.')
    } finally {
      setLoading(false)
    }
  }, [fetchDashboard])

  useEffect(() => {
    let active = true

    fetchDashboard()
      .then(({ healthData, postsData }) => {
        if (!active) return
        setHealth(healthData)
        setPosts(postsData)
      })
      .catch(() => {
        if (!active) return
        setHealth({ status: 'offline', service: 'CodeConnect.Api' })
        setError('Não foi possível conectar ao backend C# (.NET). Execute "npm run dev" na raiz do monorepo.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [fetchDashboard])

  async function handleCreatePost(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    const tags = tagsInput
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, summary, author, tags }),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error || 'Erro ao publicar post.')
      }

      const created = await response.json()
      setPosts((prev) => [created, ...prev])
      setTitle('')
      setSummary('')
      setAuthor('')
      setTagsInput('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao publicar post.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleLike(id) {
    try {
      const response = await fetch(`/api/posts/${id}/like`, { method: 'POST' })
      if (!response.ok) return

      const updated = await response.json()
      setPosts((prev) => prev.map((post) => (post.id === updated.id ? updated : post)))
    } catch {
      setError('Erro ao curtir publicação.')
    }
  }

  const statusDotClass =
    health.status === 'healthy'
      ? 'status-dot online'
      : health.status === 'offline'
        ? 'status-dot offline'
        : 'status-dot'

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <h1>CodeConnect</h1>
          <p>Monorepo React.js + Vite &amp; C# .NET</p>
        </div>

        <div className="status-badge" title="Status do backend C# .NET">
          <span className={statusDotClass} aria-hidden="true" />
          <span>
            {health.service}: {health.status}
          </span>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <main className="layout">
        <section className="panel">
          <h2>Novo Post</h2>
          <form className="post-form" onSubmit={handleCreatePost}>
            <label>
              Título
              <input
                type="text"
                placeholder="Ex: Novidades do .NET 10"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>

            <label>
              Resumo
              <textarea
                rows={3}
                placeholder="Compartilhe uma dica técnica ou projeto..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                required
              />
            </label>

            <label>
              Autor
              <input
                type="text"
                placeholder="@seuusuario"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
            </label>

            <label>
              Tags (separadas por vírgula)
              <input
                type="text"
                placeholder="React, Vite, C#"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
              />
            </label>

            <button className="btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Publicando...' : 'Publicar'}
            </button>
          </form>
        </section>

        <section>
          <div className="feed-header">
            <h2>Feed da Comunidade ({posts.length})</h2>
            <button type="button" className="btn-secondary" onClick={loadData}>
              Atualizar
            </button>
          </div>

          {loading ? (
            <div className="panel">Carregando publicações...</div>
          ) : (
            <div className="feed-list">
              {posts.map((post) => (
                <article key={post.id} className="post-card">
                  <h3>{post.title}</h3>
                  <p>{post.summary}</p>

                  {post.tags?.length > 0 && (
                    <div className="tags">
                      {post.tags.map((tag) => (
                        <span key={tag} className="tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="post-footer">
                    <span>{post.author}</span>
                    <button
                      type="button"
                      className="btn-like"
                      onClick={() => handleLike(post.id)}
                    >
                      ▲ Curtir ({post.likes})
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
