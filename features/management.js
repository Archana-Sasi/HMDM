import { pageHeader, panel, actionButton } from './shared.js';

const groups = [
  ['Manage', ['Groups & Devices', 'Profiles', 'Telecom Expense Mgmt', 'Certificates', 'Alerts', 'Content Management', 'Automate OS Updates']],
  ['Apps', ['App Repository', 'App Update Policy']],
  ['Tools', ['Announcements', 'Remote Control']],
  ['Conditional Access', ['Exchange', 'Office 365', 'Office 365 MAM policy']],
  ['Geofencing', ['Fence Policy', 'Fence Repository']],
];

function getGroups() {
  try { return JSON.parse(localStorage.getItem('ascent-management-groups') || '[]'); }
  catch { return []; }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

export function renderGroupsDevices(tab = 'Groups') {
  const headers = tab === 'Groups'
    ? ['', 'Group Name', 'Profile Count', 'Apps Count', 'Group Type', 'Content Count', 'Modified by', 'Modified Time', 'Members', 'Action', 'Group Category']
    : tab === 'Devices'
      ? ['', 'Device Name', 'Platform', 'Group', 'User', 'Status', 'Last Seen', 'Action']
      : ['', 'User Name', 'Email', 'Department', 'Device Count', 'Status', 'Action'];
  const rows = tab === 'Groups' ? getGroups() : [];
  const tableRows = rows.length
    ? rows.map(row => { const name = escapeHtml(row.name); return `<tr><td><input type="checkbox" aria-label="Select ${name}"></td><td><a href="#" class="management-record-link">${name}</a></td><td>${row.profileCount || 0}</td><td>${row.appsCount || 0}</td><td>Device Group</td><td>${row.contentCount || 0}</td><td>${escapeHtml(row.modifiedBy || 'You')}</td><td>${new Date(row.modifiedAt).toLocaleString()}</td><td>${row.members || 0}</td><td><button class="management-more" aria-label="Actions for ${name}">•••</button></td><td>${escapeHtml(row.category || 'Static')}</td></tr>`; }).join('')
    : `<tr><td colspan="${headers.length}" class="management-empty">No ${tab.toLowerCase()} to display.</td></tr>`;
  return `<div class="groups-devices">
    <div class="groups-tabs" role="tablist" aria-label="Groups, devices, and users">${['Groups', 'Devices', 'Users'].map(name => `<button role="tab" aria-selected="${name === tab}" class="${name === tab ? 'selected' : ''}" data-groups-tab="${name}">${name}</button>`).join('')}</div>
    <div class="groups-toolbar"><div class="groups-actions"><button class="groups-action primary" data-group-action="Create ${tab === 'Groups' ? 'Group' : tab.slice(0, -1)}">＋ <span>Create ${tab === 'Groups' ? 'Group' : tab.slice(0, -1)}</span>⌄</button><button class="groups-action" data-group-action="Delete ${tab === 'Groups' ? 'Group' : tab.slice(0, -1)}">× <span>Delete ${tab === 'Groups' ? 'Group' : tab.slice(0, -1)}</span></button><button class="groups-action" data-group-action="Action">⚙ <span>Action</span>⌄</button></div><div class="groups-tools"><a href="#" class="groups-tip">♧ <span>Looking for enhancements in managing ${tab.toLowerCase()}?</span></a><button aria-label="Refresh">⟳</button><button aria-label="Filter">▽</button><input class="groups-search" aria-label="Search ${tab.toLowerCase()}" placeholder="Search ${tab.toLowerCase()}" hidden><button class="groups-search-toggle" aria-label="Search">⌕</button><button aria-label="Table settings">▤</button><button aria-label="Export">↥</button></div></div>
    <div class="groups-table-scroll"><table class="groups-table"><thead><tr>${headers.map((head, index) => `<th>${index === 0 && tab === 'Groups' ? '<input type="checkbox" aria-label="Select all groups">' : head}</th>`).join('')}</tr></thead><tbody>${tableRows}</tbody></table></div>
    <div class="groups-pagination"><label>Rows per page: <select aria-label="Rows per page"><option>25</option><option>50</option><option>100</option></select></label><span>${rows.length ? `1 - ${rows.length} of ${rows.length}` : '0 items'}</span><button aria-label="Previous page" disabled>‹</button><button aria-label="Next page" disabled>›</button></div>
  </div>`;
}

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
      ${renderGroupsDevices()}
    </div></div>`;
}
