async function run() {
  const res = await fetch('https://dzine2webpay-legacy.vercel.app/assets/index-F4VY8VFB.js');
  const data = await res.text();
  const idx = data.indexOf('id:"faq"');
  if (idx !== -1) {
    console.log(data.substring(idx - 2000, idx + 500));
  }
}
run();
