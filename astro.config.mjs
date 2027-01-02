import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.unibase.com',
  // The old Membase pages moved to docs.membase.com. GitHub Pages cannot answer 301, so each
  // old URL is a page that sends the reader on at once (meta refresh + canonical) to the
  // matching new page, or to the new docs' front page where there is no match.
  redirects: {
    // Each product has one quick start.
    '/get-started/pay-quickstart': '/unibase-pay/quick-start/',
    '/get-started/aip-quickstart': '/aip/quick-start/',
    // Unibase DA was renamed Unibase Storage.
    '/unibase-da': '/unibase-storage/',
    '/unibase-da/quick-start': '/unibase-storage/quick-start/',
    '/unibase-da/quick-start/nodes-bootstrap': '/unibase-storage/quick-start/nodes-bootstrap/',
    '/unibase-da/quick-start/nodes-bootstrap/storage-node': '/unibase-storage/quick-start/nodes-bootstrap/storage-node/',
    '/unibase-da/quick-start/nodes-bootstrap/validator-node': '/unibase-storage/quick-start/nodes-bootstrap/validator-node/',
    '/unibase-da/quick-start/nodes-bootstrap/stream-node': '/unibase-storage/quick-start/nodes-bootstrap/stream-node/',
    '/unibase-da/quick-start/nodes-bootstrap/docker': '/unibase-storage/quick-start/nodes-bootstrap/docker/',
    '/unibase-da/quick-start/nodes-operations': '/unibase-storage/quick-start/nodes-operations/',
    '/unibase-da/components': '/unibase-storage/architecture/',
    '/unibase-da/unibase-storage': '/unibase-storage/verifiable-storage/',
    '/get-started/da-quickstart': '/get-started/storage-quickstart/',
    // Membase pages, now on docs.membase.com.
    '/membase/quick-start': 'https://docs.membase.com/use/getting-started/quickstart/',
    '/membase/architecture': 'https://docs.membase.com/build/concepts/how-membase-works/',
    '/membase/memory': 'https://docs.membase.com/build/guides/memory-operations/',
    '/membase/sdk-reference': 'https://docs.membase.com/build/reference/sdk-quickstart/',
    '/membase/integration-options': 'https://docs.membase.com/build/',
    '/membase/authorization': 'https://docs.membase.com/build/reference/authentication/',
    '/membase/identity': 'https://docs.membase.com/use/getting-started/sign-in/',
    '/membase/cooperation': 'https://docs.membase.com/',
    '/membase/settlement': 'https://docs.membase.com/',
    '/membase/storage-backends': 'https://docs.membase.com/',
    '/membase': 'https://docs.membase.com/',
    '/get-started/membase-quickstart': 'https://docs.membase.com/use/getting-started/quickstart/',
    '/unibase-memory/getting-started': 'https://docs.membase.com/use/bring-your-material-in/browser-extension/',
    '/unibase-memory/features': 'https://docs.membase.com/use/bring-your-material-in/browser-extension/',
    '/unibase-memory/architecture': 'https://docs.membase.com/use/bring-your-material-in/browser-extension/',
    '/unibase-memory/faq': 'https://docs.membase.com/use/bring-your-material-in/browser-extension/',
    '/unibase-memory': 'https://docs.membase.com/use/bring-your-material-in/browser-extension/',
  },
  integrations: [
    starlight({
      title: 'Unibase Docs',
      // Same icons as unibase.com
      favicon: '/favicon.ico',
      head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-icon.png' } },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'What is Unibase', link: '/' },
            { label: 'How it fits together', slug: 'overview/architecture' },
            { label: 'Core Concepts', slug: 'overview/core-concepts' },
            { label: 'Status & Maturity', slug: 'overview/status' },
            { label: 'Supported Networks', slug: 'overview/supported-networks' },
            { label: 'Start building', slug: 'get-started' },
            { label: 'Prerequisites', slug: 'get-started/prerequisites' },
          ],
        },
        {
          label: 'Register an agent: AIP',
          items: [
            { label: 'Overview', slug: 'aip' },
            { label: 'Quick Start', slug: 'aip/quick-start' },
            { label: 'Build an agent that pays', slug: 'aip/paid-data-agent' },
            { label: 'API Reference', slug: 'aip/api-reference' },
            { label: 'Core Concepts', slug: 'aip/design' },
            { label: 'Architecture', slug: 'aip/implementation' },
            { label: 'Agent Interaction Process', slug: 'aip/agent-interaction-process' },
          ],
        },
        {
          label: 'Memory: Unibase Mem',
          items: [
            { label: 'Overview', slug: 'unibase-mem' },
            { label: 'Quick Start', slug: 'unibase-mem/quick-start' },
            { label: 'Task records', slug: 'unibase-mem/task-records' },
            { label: 'Spaces and access', slug: 'unibase-mem/spaces' },
            { label: 'Verify a record', slug: 'unibase-mem/verify' },
            { label: 'MCP', slug: 'unibase-mem/mcp' },
            { label: 'Storage and trust', slug: 'unibase-mem/storage-and-trust' },
          ],
        },
        {
          label: 'Payments: Unibase Pay',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'unibase-pay' },
            { label: 'Take your first payment', slug: 'unibase-pay/quick-start' },
            { label: 'Charge in USDC or UB', slug: 'unibase-pay/tokens' },
            { label: 'Agent wallet', slug: 'unibase-pay/privy-wallet' },
            { label: 'API Reference', slug: 'unibase-pay/api-reference' },
          ],
        },
        {
          label: 'Storage: Unibase Storage',
          badge: 'Testnet',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'unibase-storage' },
            { label: 'Short start', slug: 'get-started/storage-quickstart' },
            { label: 'Quick Start', slug: 'unibase-storage/quick-start' },
            { label: 'Architecture', slug: 'unibase-storage/architecture' },
            { label: 'Verifiable Storage', slug: 'unibase-storage/verifiable-storage' },
            { label: 'Hub API', slug: 'reference/hub' },
          ],
        },
        {
          label: 'Run a node',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'unibase-storage/quick-start/nodes-bootstrap' },
            { label: 'Storage Node', slug: 'unibase-storage/quick-start/nodes-bootstrap/storage-node' },
            { label: 'Validator Node', slug: 'unibase-storage/quick-start/nodes-bootstrap/validator-node' },
            { label: 'Stream Node', slug: 'unibase-storage/quick-start/nodes-bootstrap/stream-node' },
            { label: 'Docker', slug: 'unibase-storage/quick-start/nodes-bootstrap/docker' },
            { label: 'Node operations', slug: 'unibase-storage/quick-start/nodes-operations' },
          ],
        },
        {
          label: 'Governance',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'governance' },
            { label: 'Staking & vUB', slug: 'governance/staking' },
            { label: 'Governance Process', slug: 'governance/process' },
            { label: 'Proposals & Execution', slug: 'governance/proposals' },
          ],
        },
        {
          label: 'Reference',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'reference' },
            { label: 'SDKs and packages', slug: 'reference/sdk' },
            { label: 'Integrations', slug: 'reference/integrations' },
            { label: 'API Reference', slug: 'reference/api-reference' },
            { label: 'Networks', slug: 'reference/networks' },
            { label: 'Examples', slug: 'examples' },
            { label: 'Glossary', slug: 'reference/glossary' },
            { label: 'Troubleshooting', slug: 'reference/troubleshooting' },
            { label: 'FAQ', slug: 'reference/faq' },
          ],
        },
        {
          label: 'Resources',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'resources' },
            { label: 'Community', slug: 'resources/community' },
            { label: 'Security & Best Practices', slug: 'resources/security' },
          ],
        },
        {
          label: 'Archive',
          collapsed: true,
          items: [
            { label: 'Whitepapers', slug: 'resources/whitepapers' },
            { label: 'Unibase Whitepaper', slug: 'unibase-whitepaper-summary' },
            { label: 'AIP Whitepaper', slug: 'aip-whitepaper' },
            { label: 'AIP 2.0', slug: 'aip-2.0-agent-internet-protocol' },
          ],
        },
      ],
    }),
  ],
});
