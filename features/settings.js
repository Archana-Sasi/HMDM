import { pageHeader, panel, actionButton } from './shared.js';
export function renderSettings() {
  const items = [['Organization profile', 'Company name, logo, and contact details'], ['Administrator access', 'Manage admin users and role permissions'], ['Notifications', 'Choose the alerts your team receives'], ['Security preferences', 'Session timeout and sign-in requirements']];
  const rows = items.map(([title, detail]) => `<button class="setting-row" data-feature-action="${title}"><span><b>${title}</b><small>${detail}</small></span><em>Not configured</em><strong>›</strong></button>`).join('');
  return `${pageHeader('WORKSPACE CONFIGURATION', 'Settings', 'Configure your organization and administrator preferences.', actionButton('Save changes'))}<div class="settings-layout"><nav class="settings-tabs"><button class="selected">General</button><button>Administrators</button><button>Notifications</button><button>Security</button><button>Integrations</button></nav>${panel('Workspace settings', 'Configure your workspace preferences', rows)}</div>`;
}
