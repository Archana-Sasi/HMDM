import { pageHeader, panel } from './shared.js';
export function renderAudit() {
  const filters = `<div class="inventory-filters"><input type="search" placeholder="Search audit events" aria-label="Search audit events" disabled><select aria-label="Filter activity" disabled><option>All activity</option></select><select aria-label="Filter user" disabled><option>All users</option></select></div>`;
  return `${pageHeader('ADMIN ACTIVITY', 'Audit', 'A time-stamped record of changes across your MDM workspace.', '<button class="button feature-secondary" data-feature-action="Export audit log">Export log</button>')}${filters}${panel('Activity log', 'No recorded activity', '<div class="empty-state">Workspace events will appear here as administrators use the MDM.</div>')}`;
}
