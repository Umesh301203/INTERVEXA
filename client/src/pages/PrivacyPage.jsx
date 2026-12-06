import { ShieldCheck } from 'lucide-react';
import { AmbientBackground } from '../components/ui/AmbientBackground';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';
import './PublicPages.css';

const PRIVACY_SECTIONS = [
  {
    title: '1. Information You Provide',
    body: 'When you create an INTERVEXA account in upcoming authenticated phases, we collect your name, email address, and optional academic details such as education level, stream, course, and technical skills to personalize your interview preparation.',
  },
  {
    title: '2. How Practice Data Is Used',
    body: 'Mock interview responses, MCQ results, and preparation history are used solely to display your performance feedback and help you track improvement over time.',
  },
  {
    title: '3. Security Practices',
    body: 'Account passwords are never stored in plain text and are designed to be hashed securely on the server. Environment credentials remain strictly isolated from client-side code.',
  },
  {
    title: '4. Contact & Updates',
    body: 'If you have questions about how data is handled within INTERVEXA, reach out via our Contact page.',
  },
];

export function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <AmbientBackground />
        <div className="container page-hero-inner">
          <Reveal>
            <Badge icon={<ShieldCheck size={14} />}>Privacy Policy</Badge>
          </Reveal>
          <Reveal delay={60}>
            <h1>Your Preparation Data, Handled Responsibly</h1>
          </Reveal>
          <Reveal delay={120}>
            <p>
              An overview of how INTERVEXA approaches learner profiles,
              interview responses, and platform security.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container legal-stack">
          {PRIVACY_SECTIONS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 50}>
              <Card className="legal-card">
                <h2>{item.title}</h2>
                <p>{item.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
