export function initReports(showToast) {
  const modal = document.getElementById('modalBackdrop');
  const nameField = document.getElementById('reportName');
  function openModal(name = 'Device inventory') {
    nameField.value = name;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => nameField.focus(), 80);
  }
  function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
  document.getElementById('newReport').addEventListener('click', () => openModal());
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('cancelButton').addEventListener('click', closeModal);
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
  document.querySelectorAll('.report-card').forEach(card => card.addEventListener('click', () => openModal(card.dataset.name)));
  document.querySelectorAll('.category-tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelector('.category-tab.selected')?.classList.remove('selected');
    tab.classList.add('selected');
    document.querySelectorAll('.report-card').forEach(card => { card.hidden = tab.dataset.category !== 'All reports' && card.dataset.category !== tab.dataset.category; });
  }));
  document.getElementById('reportForm').addEventListener('submit', event => {
    event.preventDefault();
    const row = document.createElement('tr');
    document.querySelector('#recentRows .empty-state')?.closest('tr')?.remove();
    const nameCell = document.createElement('td');
    const icon = document.createElement('span'); icon.className = 'table-file blue-bg'; icon.textContent = '▤';
    const label = document.createElement('span'); label.className = 'table-name';
    label.textContent = `${nameField.value.trim() || 'Device inventory'} — ${document.getElementById('deviceScope').value.split(' (')[0]}`;
    nameCell.append(icon, label);
    const owner = document.createElement('td');
    owner.textContent = '—';
    const time = document.createElement('td'); time.textContent = 'Just now';
    const status = document.createElement('td'); status.innerHTML = '<span class="status-pill ready"><i></i>Ready</span>';
    const menu = document.createElement('td'); menu.innerHTML = '<button class="row-menu" aria-label="Report actions">•••</button>';
    row.append(nameCell, owner, time, status, menu);
    document.getElementById('recentRows').prepend(row);
    closeModal();
    showToast('Report submitted', `${document.getElementById('reportType').value} is ready to download.`);
  });
  document.getElementById('viewAll').addEventListener('click', () => document.querySelector('[data-category="All reports"]').click());
  document.getElementById('historyButton').addEventListener('click', () => showToast('Report history', 'Showing your most recent generated reports.'));
  document.getElementById('scheduleButton').addEventListener('click', () => { document.getElementById('delivery').value = 'Schedule delivery'; openModal('Weekly device inventory'); });
  document.getElementById('tipButton').addEventListener('click', () => { document.getElementById('delivery').value = 'Schedule delivery'; openModal('Weekly device inventory'); });
  document.getElementById('exportButton').addEventListener('click', () => { document.getElementById('format').value = 'CSV spreadsheet'; openModal('Device inventory'); });
}
