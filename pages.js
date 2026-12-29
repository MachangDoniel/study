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
    title: "Digital envelopes",
    short: "Envelopes",
    url: "Security/Cryptography/envelope.html",
    topic: "Cryptography",
    date: "2026-12-29",
    about: "Lock a message with a one-time key, lock that key with RSA, then tamper with the result.",
    chapter: 7
  },
  {
    title: "Security issues: app and server",
    short: "App and server",
    url: "Security/App-Security/security-issues.html",
    topic: "App security",
    date: "2026-12-28",
    about: "Sort issues by where they must be fixed, tamper with a request, and learn the OWASP Top 10.",
    chapter: 1
  },
  {
    title: "Four ways apps are attacked",
    short: "App attacks",
    url: "Security/App-Security/app-attacks.html",
    topic: "App security",
    date: "2026-12-28",
    about: "Decompiling, traffic interception, code injection and modified packages, and what stops each one.",
    chapter: 2
  },
  {
    title: "Integrity and attestation",
    short: "Attestation",
    url: "Security/App-Security/attestation.html",
    topic: "App security",
    date: "2026-12-28",
    about: "Follow a check from app to server, and see which attacks it catches and misses.",
    chapter: 3
  },
  {
    title: "Vulnerability testing",
    short: "Testing",
    url: "Security/App-Security/vuln-testing.html",
    topic: "App security",
    date: "2026-12-28",
    about: "Score a weakness with CVSS, and follow a security test from permission to retest.",
    chapter: 4
  },
  {
    title: "Storing secrets on a phone",
    short: "Secrets",
    url: "Security/App-Security/secure-storage.html",
    topic: "App security",
    date: "2026-12-29",
    about: "Compare four ways to keep a token, see who can still steal it, and move old data to a new lock.",
    chapter: 5
  },
  {
    title: "Saving files safely",
    short: "Files",
    url: "Security/App-Security/file-storage.html",
    topic: "App security",
    date: "2026-12-29",
    about: "See who can read a saved receipt, and follow a save that is cancelled, cut off or closed early.",
    chapter: 6
  },
  {
    title: "Network basics",
    short: "Basics",
    url: "Security/Network/network-basics.html",
    topic: "Network security",
    date: "2026-12-28",
    about: "Private and public addresses, ports, subnets, and what a listener sees with HTTP and HTTPS.",
    chapter: 1
  },
  {
    title: "DMZ, MZ and core zone",
    short: "Zones",
    url: "Security/Network/zones.html",
    topic: "Network security",
    date: "2026-12-28",
    about: "See how far an attacker gets from each network zone, and follow one request through them.",
    chapter: 2
  },
  {
    title: "Firewalls and load balancers",
    short: "Firewalls",
    url: "Security/Network/firewalls.html",
    topic: "Network security",
    date: "2026-12-28",
    about: "Reorder firewall rules, watch traffic pass or drop, and share requests between servers.",
    chapter: 3
  },
  {
    title: "Connecting banks and partners",
    short: "Bank links",
    url: "Security/Network/bank-links.html",
    topic: "Network security",
    date: "2026-12-28",
    about: "Trace a transfer through a payment switch, lose a reply, and join two networks safely.",
    chapter: 4
  },
  {
    title: "The hosts file",
    short: "Hosts file",
    url: "Security/Network/hosts-file.html",
    topic: "Network security",
    date: "2026-12-29",
    about: "Give a name an address, tell an unknown host from a refused connection, and look up every command.",
    chapter: 5
  },
  {
    title: "ECB vs GCM encryption",
    url: "Random-Study/ecb-vs-gcm.html",
    topic: "Random study",
    date: "2026-12-28",
    about: "How AES-ECB and AES-GCM work, step by step, with live bytes, a picture test and a tamper test."
  }
];
