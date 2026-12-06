import { ArrowLeft } from 'lucide-react';
import { AmbientBackground } from '../components/ui/AmbientBackground';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import './PublicPages.css';

export function NotFoundPage() {
  return (
    <section className="page-hero" style={{ minHeight: '62svh', display: 'flex', alignItems: 'center' }}>
      <AmbientBackground />
      <div className="container page-hero-inner">
        <Badge>404 – Page Not Found</Badge>
        <h1>The Page You Requested Doesn&apos;t Exist</h1>
        <p>
          The link may have moved or been mistyped. Return to the INTERVEXA
          homepage to explore features and preparation tracks.
        </p>
        <Button to="/" variant="primary" size="lg" leftIcon={<ArrowLeft size={18} />}>
          Back to Home
        </Button>
      </div>
    </section>
  );
}
