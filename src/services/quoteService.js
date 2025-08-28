export async function fetchMotivationalQuote() {
  // Reliable public endpoint
  try {
    const res = await fetch('https://api.quotable.io/random?tags=success|inspirational|wisdom');
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();
    return { content: data.content, author: data.author };
  } catch (e) {
    // Fallback offline quotes
    const fallback = [
      { content: 'Small steps each day add up to big results.', author: 'Unknown' },
      { content: 'Discipline is choosing what you want most over what you want now.', author: 'Abraham Lincoln' },
      { content: 'Focus on being productive instead of busy.', author: 'Tim Ferriss' },
    ];
    return fallback[Math.floor(Math.random() * fallback.length)];
  }
}
