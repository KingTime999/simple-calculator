document.getElementById('calc').addEventListener('click', async () => {
  const a = document.getElementById('a').value;
  const b = document.getElementById('b').value;
  const op = document.getElementById('op').value;
  const resDiv = document.getElementById('result');

  // call backend API (or you could compute on client)
  try {
    const r = await fetch(`/api/calc?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}&op=${encodeURIComponent(op)}`);
    const data = await r.json();
    if (!r.ok) resDiv.textContent = 'Error: ' + (data.error || 'unknown');
    else resDiv.textContent = 'Result: ' + data.result;
  } catch (err) {
    resDiv.textContent = 'Network or server error';
  }
});
