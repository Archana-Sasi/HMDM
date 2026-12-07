import { renderDashboard } from './features/dashboard.js';
import { renderManagement, renderGroupsDevices } from './features/management.js';
import { renderInventory } from './features/inventory.js';
import { renderEnrollment } from './features/enrollment.js';
import { renderSettings } from './features/settings.js';
import { renderAudit } from './features/audit.js';
import { initReports } from './features/reports.js';

const pages = { dashboard: renderDashboard, management: renderManagement, inventory: renderInventory, enrollment: renderEnrollment, settings: renderSettings, audit: renderAudit };
const featureView = document.getElementById('featureView');
const reportsPage = document.getElementById('reportsPage');
let reportsInitialized = false;

function showToast(title, message) {
  const toast = document.getElementById('toast');
  toast.querySelector('b').textContent = title;
  toast.querySelector('small').textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('visible'), 4500);
}

async function navigate(page) {
  const link = document.querySelector(`.rail-link[data-page="${page}"]`);
  if (!link) return;
  document.querySelectorAll('.rail-link').forEach(item => item.classList.toggle('active', item === link));
  document.getElementById('currentPageName').textContent = link.textContent.trim();
  history.replaceState(null, '', `#${page}`);
  if (page === 'reports') {
    featureView.hidden = true;
    reportsPage.hidden = false;
    if (!reportsInitialized) {
      reportsPage.innerHTML = await fetch('./features/reports.html').then(response => response.text());
      initReports(showToast);
      reportsInitialized = true;
    }
  } else {
    reportsPage.hidden = true;
    featureView.hidden = false;
    featureView.innerHTML = pages[page]();
    wireFeaturePage(page);
  }
  document.getElementById('sidebar').classList.remove('open');
}

function wireFeaturePage(page) {
  if (page === 'management') featureView.querySelectorAll('.management-nav-item').forEach(item => item.addEventListener('click', () => {
    featureView.querySelector('.management-nav-item.selected')?.classList.remove('selected');
    featureView.querySelector('.management-nav-item[aria-current="page"]')?.removeAttribute('aria-current');
    item.classList.add('selected');
    item.setAttribute('aria-current', 'page');
    const section = item.dataset.managementSection;
    document.getElementById('managementContent').innerHTML = section === 'Groups & Devices'
      ? renderGroupsDevices()
      : `<section class="feature-panel"><div class="feature-panel-heading"><div><h2>${section}</h2><p>Manage ${section.toLowerCase()} for your organization</p></div><button class="feature-secondary" data-feature-action="Add ${section}">Add new</button></div><div class="empty-state">${section} settings and records will appear here as your organization is configured.</div></section>`;
  }));
  if (page === 'management') document.getElementById('managementContent').addEventListener('click', event => {
    const tab = event.target.closest('[data-groups-tab]');
    if (tab) {
      document.getElementById('managementContent').innerHTML = renderGroupsDevices(tab.dataset.groupsTab);
      return;
    }
    const searchToggle = event.target.closest('.groups-search-toggle');
    if (searchToggle) {
      const search = document.querySelector('.groups-search');
      search.hidden = false;
      search.focus();
      return;
    }
    const action = event.target.closest('[data-group-action]');
    if (action?.dataset.groupAction === 'Create Group') {
      const name = window.prompt('Enter a name for the new group:')?.trim();
      if (!name) return;
      const groups = JSON.parse(localStorage.getItem('ascent-management-groups') || '[]');
      if (groups.some(group => group.name.toLowerCase() === name.toLowerCase())) return showToast('Group already exists', 'Choose a different group name.');
      groups.push({ name, modifiedBy: 'You', modifiedAt: new Date().toISOString(), profileCount: 0, appsCount: 0, contentCount: 0, members: 0, category: 'Static' });
      localStorage.setItem('ascent-management-groups', JSON.stringify(groups));
      document.getElementById('managementContent').innerHTML = renderGroupsDevices('Groups');
      return showToast('Group created', `${name} was added to your groups.`);
    }
    if (action) showToast(action.dataset.groupAction, 'This action is ready to be connected to your management service.');
  });
  if (page === 'management') document.getElementById('managementContent').addEventListener('input', event => {
    if (!event.target.matches('.groups-search')) return;
    const value = event.target.value.toLowerCase();
    document.querySelectorAll('.groups-table tbody tr').forEach(row => { row.hidden = !row.textContent.toLowerCase().includes(value); });
  });
  if (page === 'inventory') {
    const search = document.getElementById('inventorySearch');
    search?.addEventListener('input', () => {
      const value = search.value.toLowerCase();
      document.querySelectorAll('.feature-table tbody tr').forEach(row => { row.hidden = !row.textContent.toLowerCase().includes(value); });
    });
  }
  if (page === 'settings') featureView.querySelectorAll('.settings-tabs button').forEach(tab => tab.addEventListener('click', () => {
    featureView.querySelector('.settings-tabs .selected')?.classList.remove('selected');
    tab.classList.add('selected');
    showToast(`${tab.textContent} settings`, 'This section is ready for your configuration fields.');
  }));
}

document.querySelectorAll('.rail-link').forEach(link => link.addEventListener('click', event => { event.preventDefault(); navigate(link.dataset.page); }));
document.getElementById('menuButton').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('toastClose').addEventListener('click', () => document.getElementById('toast').classList.remove('visible'));
featureView.addEventListener('click', event => {
  const button = event.target.closest('[data-feature-action]');
  if (!button) return;
  const action = button.dataset.featureAction;
  if (/enroll|enrollment|pending/i.test(action)) return navigate('enrollment');
  if (/audit/i.test(action)) return navigate('audit');
  if (/inventory|devices/i.test(action)) return navigate('inventory');
  showToast(action, 'This feature is ready to be configured for your workspace.');
});
window.addEventListener('hashchange', () => navigate(location.hash.slice(1) || 'dashboard'));
navigate(location.hash.slice(1) || 'dashboard');
