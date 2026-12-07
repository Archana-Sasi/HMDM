export function pageHeader(eyebrow, title, description, action = '') {
  return `<div class="feature-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p class="subtitle">${description}</p></div>${action}</div>`;
}

export function panel(title, subtitle, body, extra = '') {
  return `<section class="feature-panel"><div class="feature-panel-heading"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div>${extra}</div>${body}</section>`;
}

export function table(headers, rows) {
  return `<div class="feature-table-wrap"><table class="feature-table"><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export function actionButton(text, action = 'primary') {
  return `<button class="button ${action === 'primary' ? 'button-primary' : 'feature-secondary'}" data-feature-action="${text}">${text}</button>`;
}
