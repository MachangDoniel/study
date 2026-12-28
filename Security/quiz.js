// Quiz and chapter links for every series in Security. The first option is always the right answer; the page shuffles them.
// Each question: [question, [right, wrong, wrong, wrong], explanation]
const QUIZ={
'aes':[
['How much data does AES encrypt in one go?',['16 bytes','8 bytes','32 bytes','As much as you give it'],'The AES block is always 16 bytes (128 bits), whatever the key size.'],
['How many rounds does AES use with a 256-bit key?',['14','10','12','16'],'It is 10 rounds for 128-bit keys, 12 for 192-bit keys and 14 for 256-bit keys.'],
['Which step brings in the secret key?',['AddRoundKey','SubBytes','ShiftRows','MixColumns'],'The other three steps are fixed and public. Only AddRoundKey uses key material.'],
['Why does AES need the S-box?',['It is the only non-linear step','It makes the block shorter','It creates the round keys at random','It removes padding'],'Without a non-linear step, AES would be a set of linear equations that are easy to solve.'],
['Which step does the last round leave out?',['MixColumns','AddRoundKey','ShiftRows','SubBytes'],'The final round runs SubBytes, ShiftRows and AddRoundKey only.'],
['In the Galois field used by AES, what is addition?',['XOR','Ordinary addition','Multiplication by 2','A table lookup'],'Adding two bytes in this field is a bitwise XOR, so nothing carries over.']],
'modes':[
['What is the main weakness of ECB?',['Equal blocks give equal ciphertext','It needs two keys','It only works on short messages','It is too slow'],'Each block is encrypted alone, so patterns in the message show through.'],
['What is the first CBC block XORed with?',['The initialization vector (IV)','The key','The last ciphertext block','Its own padding'],'The first block has no block before it, so a random IV takes that place.'],
['Which rule applies to a CBC IV?',['It must be random, but it can be public','It must be kept secret','It can be the same every time','It must equal the key'],'The IV travels with the message. It has to be unpredictable, not hidden.'],
['Which CBC operation can run in parallel?',['Decryption','Encryption','Both','Neither'],'The receiver already has every ciphertext block. Encryption must wait for each previous block.'],
['An attacker flips one bit in CBC ciphertext block 1. What does the receiver see?',['Block 1 is garbled and one bit changes in block 2','Only block 1 changes','Every block is garbled','Decryption always fails with an error'],'Block 1 goes through AES and is scrambled. It is also XORed into block 2, where only the matching bit flips.'],
['What should be added to CBC to detect tampering?',['A MAC, checked before decrypting','More padding','A longer key','A second IV'],'A MAC over the IV and ciphertext exposes any change. GCM has this protection built in.']],
'rsa':[
['With p = 3 and q = 11, what is φ(n)?',['20','33','14','30'],'φ(n) = (3 − 1) × (11 − 1) = 20. The modulus n is 33.'],
['With φ(n) = 20 and e = 3, what is d?',['7','17','6','13'],'3 × 7 = 21, which leaves remainder 1 when divided by 20.'],
['How is an RSA message decrypted?',['c to the power d, mod n','c to the power e, mod n','m to the power d, mod φ(n)','c divided by e, mod n'],'Encryption raises to e. Only the private exponent d reverses it.'],
['Which key creates a digital signature?',['The signer’s private key','The signer’s public key','The receiver’s public key','A shared AES key'],'Only the owner has the private key, and anyone can check the result with the public key.'],
['Why does real RSA encryption use padding such as OAEP?',['So the same message doesn’t always give the same output','To make the key shorter','To speed up decryption','To hide the public key'],'Plain RSA is predictable, so an attacker can encrypt guesses and compare. OAEP adds randomness.'],
['Why is RSA usually paired with AES?',['RSA is slow and fits only short data','AES can’t encrypt without RSA','RSA can’t be decrypted','AES keys are public'],'RSA protects a short AES key, and AES encrypts the actual message.']],
'algorithms':[
['What does hybrid encryption do?',['Agrees on a key with public-key methods, then encrypts with a symmetric cipher','Encrypts everything twice with AES','Uses the same key for signing and hashing','Mixes two messages together'],'It solves key sharing with public-key methods and keeps the speed of a symmetric cipher.'],
['Why should new systems avoid Blowfish?',['Its 64-bit block leaks on large volumes of data','Its longest key is 56 bits','It can’t be decrypted','It needs special hardware'],'With 64-bit blocks, matching ciphertext blocks become likely after about 32 GiB under one key.'],
['Which cipher is broken because its output is biased?',['RC4','AES','Serpent','ChaCha20'],'Biases in the RC4 output reveal information about the message. TLS banned it in 2015.'],
['What can DSA do?',['Sign, but not encrypt','Encrypt, but not sign','Both','Only hash'],'DSA is a signature algorithm, so it needs a partner to provide secrecy.'],
['In the key exchange demo, what does HKDF do?',['Turns the shared secret into a clean AES key','Sends the secret to Bob','Signs the message','Compresses the message'],'A raw shared secret isn’t a good key by itself. A key derivation function makes one from it.'],
['How do you stop someone in the middle from swapping the public keys?',['Prove who owns each key, with a signature or certificate','Use a longer message','Encrypt with ECB','Send the keys twice'],'The key exchange alone gives secrecy with somebody. Authentication shows who that is.']],
'white-box':[
['What can a white-box attacker do?',['Read memory, step through code and change values','See only inputs and outputs','Measure only power use','Guess passwords online only'],'White-box cryptography assumes that the attacker controls the device.'],
['How does a white-box design use the key?',['It is merged into lookup tables','It is typed in by the user each time','It is stored as text in the app','It is replaced by the S-box'],'The tables already include the effect of the key, so its value is never loaded.'],
['Why is a table with no encodings unsafe?',['The S-box is public, so one entry reveals the key byte','The table is too large to store','The table gives wrong answers','It only works once'],'Undo the public S-box on an entry, XOR with the input, and the key byte appears.'],
['What do encodings do?',['Shuffle table inputs and outputs, with the next table undoing it','Compress the tables','Encrypt the network traffic','Replace AES with RSA'],'Values in memory look random, yet the final answer stays correct.'],
['Which attack records memory accesses and applies statistics?',['Differential computation analysis (DCA)','The BGE attack','A padding oracle attack','Brute force'],'DCA borrows its method from power analysis and needs little knowledge of the code. BGE is algebraic.'],
['How should white-box protection be treated?',['As a delay, combined with short-lived keys and server checks','As a permanent guarantee','As a replacement for hardware key storage','As a reason to skip updates'],'No published white-box AES is accepted as secure in the long term, so limit what a stolen key is worth.']],
'code-protection':[
['What is an opaque predicate?',['A condition with a fixed result that is hard to see','A variable with a one-letter name','A secret password check','A function with no return value'],'It adds a branch that never runs, which misleads anyone reading the flow.'],
['What does control flow flattening do?',['Sends every block back to a dispatcher that picks the next one','Removes all the loops','Joins all functions into one string','Deletes the symbol table'],'The natural order of the code disappears because all blocks look alike.'],
['When does the gcc -s option remove symbols?',['When linking','When compiling with -c','When the program runs','When the source is saved'],'It is a link-time option. For a finished file, use the strip command.'],
['Why give each device its own storage key?',['A key stolen from one device doesn’t open another','It makes the app smaller','It removes the need for encryption','It speeds up the login'],'Mixing in something unique to the device limits the damage to that device.'],
['What does fault diffusion protect against?',['Learning the key from deliberately caused errors','Slow network connections','Reading function names','Running out of memory'],'Any error spreads through the whole output, so the wrong answer tells the attacker nothing useful.'],
['What does obfuscation really give you?',['More time and effort for the attacker','Proof that code can’t be read','Encrypted network traffic','A replacement for server checks'],'It raises the cost of an attack. It can’t make one impossible.']],
'security-issues':[
['Which side must enforce the rules of a service?',['The server','The app','The phone’s operating system','The app store'],'The attacker controls the phone and the app on it. Only the server is under your control.'],
['A user changes an ID in a request and sees another customer’s data. What is this called?',['Broken access control','SQL injection','A supply chain failure','A weak cipher'],'The server failed to check that the record belongs to the user. It is first in the OWASP Top 10 for 2025.'],
['The app sends a price of 12 for an item that costs 1,200. What should the server do?',['Use its own catalogue price','Trust the app if HTTPS is on','Ask the app to calculate again','Encrypt the price'],'HTTPS protects data on the way. It doesn’t make a value from the user’s own phone true.'],
['Where should an app keep a login token?',['In the Android Keystore or iOS Keychain','In a plain text file','In the device log','In the source code'],'These stores are protected by the operating system, often with hardware.'],
['What prevents SQL injection?',['Parameterized queries','A longer password','Hiding error messages only','A faster database'],'They keep the user’s text separate from the command, so it can’t change the query.'],
['Why is hiding an admin button not enough?',['Anyone can call the address behind it','Buttons load too slowly','Hidden buttons use memory','Admins may forget it'],'An attacker sends requests directly. The server has to check the role.']],
'app-attacks':[
['What does decompiling an app reveal?',['Its logic and anything stored in the package','The server’s source code','Other users’ passwords','The developer’s signing key'],'Only what was shipped can be read, so don’t ship secrets.'],
['Why can the owner of a phone read HTTPS traffic from an app on it?',['They can make the phone trust their own proxy','HTTPS is broken','Wi-Fi removes encryption','Apps send a copy in plain text'],'HTTPS protects the user from others. It can’t stop someone who controls one end.'],
['What is special about an attack with Frida?',['It changes the app in memory while it runs','It breaks the server’s database','It changes the package in the store','It needs no access to a device'],'The file on disk stays the same, so checking the file finds nothing.'],
['An attacker edits a package and signs it again. What gives it away?',['The signer is different','The signature is always invalid','The app has no name','It can’t be installed anywhere'],'The new signature is valid, but it was made with a different key.'],
['What is the risk of pinning only one key?',['The app loses its connection if that key changes','The app becomes larger','Users must log in twice','Attackers learn the private key'],'Installed apps keep the old pin, so always include a backup.'],
['Which defence limits the damage of all four attacks?',['Server-side checks','Obfuscation','Certificate pinning','A splash screen'],'Whatever happens to the app, rules held on the server still apply.']],
'attestation':[
['Who should decide what to do with an attestation result?',['Your server','The app','The user','The network provider'],'An attacker who controls the app could change what it does with the answer.'],
['What does attestation detect best?',['A modified copy of the app','A stolen password','Someone reading the code','A slow server'],'The package or signer won’t match the store’s record.'],
['Why is a request hash or challenge included?',['So the result can’t be reused for another request','To make the token shorter','To hide the app’s name','To speed up the check'],'It ties the verdict to one request, which exposes replays and changes.'],
['Where does App Attest keep its private key?',['In the Secure Enclave','On Apple’s website','In the app package','In your database'],'The key never leaves the device’s hardware. Your server stores only the public key.'],
['The App Attest counter is lower than last time. What does that suggest?',['A replayed request or a copied key','A normal request','A low battery','A new app version'],'The counter must always rise. If it doesn’t, treat the request as suspicious.'],
['A thief logs in with a stolen password on a normal phone. What does attestation say?',['Everything looks genuine','The app is modified','The device is rooted','The password is stolen'],'Attestation is about the app and device, not the person. You need other checks for that.']],
'vuln-testing':[
['What do you need before testing a system?',['Written permission from its owner','A fast computer','The source code','A CVSS score'],'Without permission, the same actions can be a crime.'],
['What does a penetration test find that a scan often misses?',['Flaws in business logic','Old software versions','Open ports','Expired certificates'],'A tool doesn’t know your rules. A person can see that a step can be skipped.'],
['What does a CVSS base score measure?',['How severe a weakness is','How likely an attack is today','How long the fix takes','How much money was lost'],'Likelihood and business impact need your own judgement on top.'],
['Which CVSS 3.1 score is critical?',['9.8','7.5','6.5','8.9'],'Critical starts at 9.0. Scores from 7.0 to 8.9 are high.'],
['How do you test access control safely?',['Use two test accounts and ask for the other’s record','Open real customers’ records','Guess the admin password','Overload the server'],'Test accounts prove the hole without exposing anyone’s data.'],
['What does a retest do?',['Repeats the original steps after the fix','Tests a different system','Changes the severity to low','Replaces the report'],'It proves that the hole is closed. An automated test then keeps it closed.']],
'network-basics':[
['Which of these is a private address?',['172.20.1.5','8.8.8.8','172.40.1.5','11.0.0.1'],'The private range 172.16.0.0/12 runs from 172.16.0.0 to 172.31.255.255.'],
['What does a port number identify?',['A program or service on a machine','A country','A cable','A user account'],'The address finds the machine and the port finds the service on it.'],
['Which port does HTTPS normally use?',['443','80','22','5432'],'Port 80 is plain HTTP, 22 is SSH and 5432 is PostgreSQL.'],
['What can a listener still see when you use HTTPS?',['The address you connect to and how much you send','Your password','The page contents','Nothing at all'],'The contents are hidden, but the connection itself is visible.'],
['Which network is larger, a /16 or a /24?',['/16','/24','They are equal','It depends on the port'],'A smaller number fixes fewer bits and leaves more addresses: 65,536 against 256.'],
['Is a machine with a private address safe?',['No, others on the inside may still reach it','Yes, always','Yes, if it uses port 80','Only at night'],'One hacked machine can attack its neighbours. That’s why networks are split into zones.']],
'zones':[
['What belongs in a DMZ?',['Servers that the public must reach','The main database','Admin laptops','Backups of customer data'],'It holds only the outer layer, because it is the part most likely to be attacked.'],
['Where should the database be?',['In the core zone','In the DMZ','On the internet','On the load balancer'],'It should be reachable only from the app service.'],
['Who can use the “public” port of the core zone?',['Servers in the DMZ','Anyone on the internet','Every employee','Only the database'],'It is public only to the next zone out. The internet still can’t reach it.'],
['A web server in the DMZ is hacked. What do zones achieve?',['The attacker can take only the next allowed step','The attacker is removed','The data is encrypted','Nothing changes'],'The inner firewall leaves one path, to the app service, and can log other attempts.'],
['Why block outgoing traffic from the core zone?',['To stop malware calling home or sending data out','To save electricity','To make pages load faster','To hide the DMZ'],'Most attacks need an outgoing connection at some point.'],
['What does zero trust mean?',['Being inside the network proves nothing, so check every request','Nobody may use the network','Firewalls aren’t needed','Passwords are banned'],'Each service checks who is calling, wherever the call comes from.']],
'firewalls':[
['Two rules match the same traffic. Which one decides, in a top-down firewall?',['The first one','The last one','Both','The longest one'],'Reading stops at the first match, so order matters.'],
['What should happen to traffic that no rule matches?',['It is blocked','It is allowed','It is sent to the database','It is encrypted'],'With default deny, a forgotten rule causes a failure you notice, not an open door.'],
['What does a stateful firewall remember?',['Which connections are open','Users’ passwords','Web pages','The price of each request'],'That lets it accept replies to connections it already allowed.'],
['Which firewall can read a web request and spot SQL injection?',['A web application firewall','A packet filter','A stateful firewall without inspection','A load balancer using round robin'],'It works on the web request itself, not only on addresses and ports.'],
['How does a load balancer know a server is down?',['The server fails its health checks','Users send an email','The firewall deletes it','It checks once a year'],'It checks each server every few seconds and stops using those that fail.'],
['When is “least connections” better than round robin?',['When some requests or servers are slower','When there is one server','When all servers are down','When traffic is encrypted'],'It notices who is still busy. Round robin just takes turns.']],
'bank-links':[
['Why do banks use a shared payment switch?',['Each bank needs one link, not one to every other bank','It makes accounts free','It removes the need for security','It stores customers’ passwords'],'Ten banks would need 45 direct links, but only 10 links to a switch.'],
['Bank A gets no reply to a payment. What should it do first?',['Ask for the status, using the same reference','Send a new payment','Return the money at once','Delete the record'],'The payment may have worked. A new one could pay twice.'],
['What does idempotency mean for payments?',['Repeating the same request pays only once','Payments are always free','Every payment is anonymous','Requests are sent in pairs'],'The receiver recognizes the reference and returns the first result.'],
['Where should a partner’s connection end?',['In your DMZ','In your core zone','At your database','On an employee’s laptop'],'A gateway there can check it before anything reaches the core.'],
['What does mutual TLS add to ordinary HTTPS?',['The client proves who it is as well','Faster downloads','Larger messages','A second password'],'Usually only the server shows a certificate. Here both sides do.'],
['What is a correspondent bank?',['A bank that makes payments for another bank','A bank with no customers','A bank’s mail department','A payment app'],'It gives a bank access to places where it has no link of its own.']]
};
{
const name=location.pathname.split('/').pop().replace(/\.html$/,''),Q=QUIZ[name],page=PAGES.find(p=>p.url.endsWith('/'+name+'.html'));
const last=document.querySelector('section:last-of-type'),box=document.createElement('section');box.id='quiz';if(!last.classList.contains('pan'))box.className='pan';last.after(box);
// Chapter number above the title, and links to the chapters before and after.
const chs=PAGES.filter(p=>p.topic===page.topic&&p.chapter),at=chs.indexOf(page);
document.querySelector('h1').insertAdjacentHTML('beforebegin',`<p style="margin:0 0 8px;font-weight:600">Chapter ${at+1} of ${chs.length}</p>`);
box.insertAdjacentHTML('afterend',`<footer>${[[at-1,'Previous'],[at+1,'Next']].map(([i,t])=>chs[i]?`<a href="${chs[i].url.split('/').pop()}"><span>${t} chapter</span><b>${chs[i].chapter}. ${chs[i].title}</b></a>`:'<span></span>').join('')}</footer>`);
const mixUp=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const start=()=>{let done=0,right=0;
 box.innerHTML=`<h2>Check what you learned</h2><p>${Q.length} questions. You get the answer and the reason as soon as you choose.</p>`+Q.map(([q,o],i)=>`<fieldset data-q="${i}"><legend>${i+1}. ${q}</legend>${mixUp(o.map((t,j)=>[t,j])).map(([t,j])=>`<button data-o="${j}">${t}</button>`).join('')}<p role="status"></p></fieldset>`).join('')+'<div id="score" role="status"></div>';
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='retry'){start();box.scrollIntoView();return}
  const f=b.closest('fieldset');if(f.dataset.done)return;f.dataset.done=1;const ok=b.dataset.o==='0';done++;right+=ok;
  f.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-disabled','true');if(x.dataset.o==='0')x.className='yes';else if(x===b)x.className='miss'});
  f.querySelector('p').innerHTML=`<b>${ok?'Correct.':'Not quite.'}</b> ${ok?'':`The answer is “${Q[f.dataset.q][1][0]}”. `}${Q[f.dataset.q][2]}`;
  if(done===Q.length){const k='quiz:'+page.url;let best=right;try{best=Math.max(right,parseInt(localStorage.getItem(k))||0);localStorage.setItem(k,`${best}/${Q.length}`)}catch{}
   document.getElementById('score').innerHTML=`<div class="big">${right} of ${Q.length} correct</div><p>${right===Q.length?'You’ve got this chapter.':'Read the notes on the ones you missed, then try again.'} Best so far: ${best} of ${Q.length}.</p><button id="retry" class="pri">Try again</button>`;dispatchEvent(new Event('quizscore'))}}};
start();
}
