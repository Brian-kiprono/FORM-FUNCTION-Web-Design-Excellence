export function showToast(message) {
  let region = document.getElementById('ff-toast-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'ff-toast-region';
    region.className = 'toast-region';
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'true');
    document.body.appendChild(region);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  const span = document.createElement('span');
  span.textContent = message;
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn btn-sm btn-ghost';
  close.style.color = 'inherit';
  close.style.borderColor = 'rgba(255,255,255,0.25)';
  close.textContent = 'Dismiss';
  close.addEventListener('click', () => toast.remove());

  toast.append(span, close);
  region.appendChild(toast);

  window.setTimeout(() => {
    if (toast.isConnected) toast.remove();
  }, 3400);
}
