import { pageHeader, panel, actionButton } from './shared.js';
export function renderDashboard() {
  const stats = `<div class="feature-stats"><article><span>Enrolled devices</span><b>0</b><small>No enrolled devices yet</small></article><article><span>Compliant</span><b>—</b><small>No compliance data yet</small></article><article><span>Pending enrollment</span><b>0</b><small>No pending requests</small></article><article><span>Managed applications</span><b>0</b><small>No application data yet</small></article></div>`;
  const alert = `<div class="feature-alert"><span class="alert-mark">i</span><div><b>Start by enrolling your first device</b><p>Once devices are enrolled, this dashboard will show fleet health, platform breakdowns, and recent activity.</p></div><button data-feature-action="Start enrollment">Start enrollment →</button></div>`;
  const platform = `<div class="empty-state">Platform charts will appear after devices are enrolled.</div>`;
  const activity = `<div class="empty-state">No activity yet. Device and policy events will appear here.</div>`;
  return `${pageHeader('DEVICE MANAGEMENT', 'Dashboard', 'Your fleet at a glance. Monitor devices, enrollment, and policy health.', actionButton('Enroll a device'))}${alert}${stats}<div class="feature-grid-two">${panel('Platform type', 'Summary of managed devices', platform)}${panel('Recent activity', 'Latest changes across your workspace', activity, '<button class="text-button" data-feature-action="View audit">View audit →</button>')}</div>`;
}
