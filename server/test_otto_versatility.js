async function testOttoVersatility() {
  console.log('\n==================================================');
  console.log('🤖 TESTING OTTO AI CHATBOT VERSATILITY');
  console.log('==================================================\n');

  const testQueries = [
    'What camera settings should I use for high school sports photography?',
    'Explain Rembrandt portrait lighting setup for high schoolers',
    'How do I process 35mm B&W film in D-76 developer?',
    'Give me 3 creative photo lesson plan ideas with rubrics',
    'How does Gesundheit pricing compare to $1,800 textbooks?'
  ];

  for (const q of testQueries) {
    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q })
      });
      const data = await res.json();
      console.log(`💬 User Query: "${q}"`);
      console.log(`🤖 Otto AI Reply:\n${data.reply}\n`);
      console.log('--------------------------------------------------\n');
    } catch (err) {
      console.error(`❌ Query failed for "${q}":`, err.message);
    }
  }

  console.log('==================================================');
  console.log('🎉 OTTO AI VERSATILITY VERIFICATION COMPLETE');
  console.log('==================================================\n');
}

testOttoVersatility();
