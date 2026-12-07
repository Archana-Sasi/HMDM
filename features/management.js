import { pageHeader, panel, actionButton } from './shared.js';

const groups = [
  ['Manage', ['Groups & Devices', 'Profiles', 'Telecom Expense Mgmt', 'Certificates', 'Alerts', 'Content Management', 'Automate OS Updates']],
  ['Apps', ['App Repository', 'App Update Policy']],
  ['Tools', ['Announcements', 'Remote Control']],
  ['Conditional Access', ['Exchange', 'Office 365', 'Office 365 MAM policy']],
  ['Geofencing', ['Fence Policy', 'Fence Repository']],
];

function managementNav() {
  return `<nav class="management-nav" aria-label="Management sections">${groups.map(([heading, items], index) => `
    <section class="management-nav-group">
      <h2><span aria-hidden="true">⌄</span>${heading}</h2>
      <div>${items.map((item, itemIndex) => `<button class="management-nav-item${index === 0 && itemIndex === 0 ? ' selected' : ''}" data-management-section="${item}"${index === 0 && itemIndex === 0 ? ' aria-current="page"' : ''}>${item}</button>`).join('')}</div>
    </section>`).join('')}</nav>`;
}

export function renderManagement() {
  return `${pageHeader('FLEET ADMINISTRATION', 'Management', 'Manage devices, policies, apps, access, and location controls.', actionButton('Add management item'))}
    <div class="management-layout">${managementNav()}<div class="management-content" id="managementContent">
      ${panel('Groups & Devices', 'Organize and manage enrolled devices', '<div class="empty-state">Groups and device records will appear here as your organization is configured.</div>', '<button class="feature-secondary" data-feature-action="Manage devices">View devices</button>')}
    </div></div>`;
}
