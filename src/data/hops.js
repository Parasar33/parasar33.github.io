// The request's path through the page. Each hop is one section; ids match section ids.
export const HOPS = [
  {
    id: 'client',
    label: 'client',
    service: 'browser',
    logs: ['GET / HTTP/1.1', 'host: parasar33.github.io', 'x-visitor: you', 'dispatching request…'],
  },
  {
    id: 'services',
    label: 'services',
    service: 'career.svc',
    logs: ['fan-out → 4 upstream services', 'cdk-global.svc   200  active', 'outlier.ai       200  closed', 'infosys / aone   200  closed'],
  },
  {
    id: 'stack',
    label: 'runtime',
    service: 'stack.registry',
    logs: ['resolving dependencies…', 'loaded c#, asp.net core, java', 'loaded postgres, mysql, aws rds', 'runtime ready'],
  },
  {
    id: 'deployments',
    label: 'deployments',
    service: 'deploy.ctl',
    logs: ['listing revisions…', '14 revisions found', 'health checks passing'],
  },
  {
    id: 'response',
    label: 'response',
    service: 'edge.gateway',
    logs: ['HTTP/1.1 200 OK', 'awaiting your reply…'],
  },
];
