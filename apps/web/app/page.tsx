import CtaLinks from '../components/CtaLinks';

export default function HomePage() {
  return (
    <main id="content" className="container">
      <h1>Agent-to-Agent (A2A) & MCP integrations</h1>
      <p>
        I help teams ship pragmatic agent systems: wiring A2A transports, MCP tools, and
        reliable orchestration that passes the demo and survives production.
      </p>
      <CtaLinks />
    </main>
  );
}
