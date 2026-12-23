// Opens the shop's booking page with the same job picked. While that page runs on a computer instead of a web server, it gets
// a new address every time it starts, and where.json says where it is now. If it's off, this page says so.
(async () => {
  try {
    const { address } = await (await fetch(`where.json?${Date.now()}`, { cache: 'no-store' })).json();
    if (!/^https:\/\/[a-z0-9-]+\.(trycloudflare\.com|fly\.dev)$/.test(address)) throw new Error('no address yet');
    const { open } = await (await fetch(`${address}/book/open`, { cache: 'no-store', signal: AbortSignal.timeout(8000) })).json();
    if (!open) throw new Error('not taking bookings');
    location.replace(`${address}/book${location.search}`);
  } catch {
    document.querySelector('h1').textContent = 'Online booking is off right now';
    document.querySelector('p').firstChild.data = 'To book, call ';
  }
})();
