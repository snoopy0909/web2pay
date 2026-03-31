async function run() {
  const res = await fetch('https://dzine2webpay-legacy.vercel.app/assets/index-F4VY8VFB.js');
  const data = await res.text();
  
  // Find section IDs
  const sections = data.match(/id:"[^"]+"/g);
  console.log("Sections:", sections);
  
  // Find some hero text
  const heroText = data.match(/className:"text-[^"]*text-white[^"]*",children:"[^"]+"/g);
  if (heroText) console.log("Hero texts:", heroText.slice(0, 10));
}
run();
