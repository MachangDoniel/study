// Add one entry per study page. The home page groups them by topic, in this order.
// Pages in a series have a chapter number, and short is their label in the chapter links.
window.PAGES = [
  {
    title: "How AES works",
    short: "AES",
    url: "Security/Cryptography/aes.html",
    topic: "Cryptography",
    date: "2026-12-28",
    about: "Walk through the rounds, look up the S-box, multiply in the Galois field and watch one bit spread.",
    chapter: 1
  },
  {
    title: "ECB and CBC modes",
    short: "ECB and CBC",
    url: "Security/Cryptography/modes.html",
    topic: "Cryptography",
    date: "2026-12-28",
    about: "How block chaining hides repeats, how decryption works, and what a flipped bit does.",
    chapter: 2
  },
  {
    title: "How RSA works",
    short: "RSA",
    url: "Security/Cryptography/rsa.html",
    topic: "Cryptography",
    date: "2026-12-28",
    about: "Build a key from two primes, then encrypt, decrypt and sign a letter.",
    chapter: 3
  },
  {
    title: "Symmetric and hybrid encryption",
    short: "Ciphers",
    url: "Security/Cryptography/algorithms.html",
    topic: "Cryptography",
    date: "2026-12-28",
    about: "Which cipher to use, and a live key exchange with elliptic curves and AES.",
    chapter: 4
  },
  {
    title: "White-box cryptography",
    short: "White-box",
    url: "Security/Cryptography/white-box.html",
    topic: "Cryptography",
    date: "2026-12-28",
    about: "How keys are hidden inside lookup tables, and how published designs were broken.",
    chapter: 5
  },
  {
    title: "Code protection techniques",
    short: "Code protection",
    url: "Security/Cryptography/code-protection.html",
    topic: "Cryptography",
    date: "2026-12-28",
    about: "Obfuscation, control flow flattening, symbol stripping, key diversification and fault defences.",
    chapter: 6
  },
  {
    title: "ECB vs GCM encryption",
    url: "Random-Study/ecb-vs-gcm.html",
    topic: "Random study",
    date: "2026-12-28",
    about: "How AES-ECB and AES-GCM work, step by step, with live bytes, a picture test and a tamper test."
  }
];
