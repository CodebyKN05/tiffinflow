import Link from 'next/link';
import Shell from '../components/Shell';

export default function NotFound() {
 return <Shell><main className="content not-found"><div className="eyebrow"><span/> PAGE NOT FOUND</div><h1>We couldn’t find that page.</h1><p>The customer or page you’re looking for isn’t in this sample workspace.</p><Link className="back" href="/">← Back to the dashboard</Link></main></Shell>;
}
