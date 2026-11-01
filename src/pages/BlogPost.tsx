import { Navigate, useParams } from 'react-router-dom';
import { POSTS, REDIRECTS } from '../content/posts';
import ArticlePage from './ArticlePage';
import SEO from '../components/SEO';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const path = `/blog/${slug}/`;

  const moved = REDIRECTS[path];
  if (moved) return <Navigate to={moved} replace />;

  const post = POSTS.find((p) => p.path === path);
  if (!post) {
    return (
      <main style={{ minHeight: '70vh', paddingTop: 140, paddingBottom: 80, textAlign: 'center' }}>
        <SEO title="Post not found | ReviewLens" description="This blog post doesn't exist." noindex />
        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 16 }}>Post not found</h1>
        <p style={{ color: '#94a3b8' }}>Sorry, we couldn't find the blog post you're looking for.</p>
      </main>
    );
  }
  return <ArticlePage article={post} />;
}
