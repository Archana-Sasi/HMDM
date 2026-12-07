# Feature modules

Each sidebar destination has its own view module in `features/`:

- `dashboard.js` — fleet summary and activity
- `management.js` — device, group, policy, and app management overview
- `inventory.js` — searchable device inventory
- `enrollment.js` — enrollment methods and pending approvals
- `reports.html` and `reports.js` — report library and report submission behavior
- `settings.js` — workspace settings
- `audit.js` — administrator activity log
- `shared.js` — common page header, panel, table, and button helpers

To add a feature to an existing page, edit that page's module and add its data, markup, and click behavior in `app.js` under `wireFeaturePage` or the delegated feature action handler. To add a new sidebar page, add a `data-page` link in `index.html`, create a module that exports a render function, register it in the `pages` map in `app.js`, and add any page-specific behavior there.
