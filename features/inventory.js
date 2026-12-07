import { pageHeader, panel, actionButton } from './shared.js';
export function renderInventory() {
  const filters = `<div class="inventory-filters"><input id="inventorySearch" type="search" placeholder="Search device, user, or serial number" aria-label="Search inventory" disabled><select aria-label="Filter platform" disabled><option>All platforms</option></select><select aria-label="Filter status" disabled><option>All statuses</option></select></div>`;
  return `${pageHeader('DEVICE FLEET', 'Inventory', 'Search and review every device managed by your organization.', actionButton('Export inventory'))}${filters}${panel('All devices', '0 enrolled devices', '<div class="empty-state">No devices enrolled yet. Enrolled devices will appear here.</div>')}`;
}
