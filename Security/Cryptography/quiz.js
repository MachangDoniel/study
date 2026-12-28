// Quiz for each chapter. The first option is always the right answer; the page shuffles them.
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
['What does obfuscation really give you?',['More time and effort for the attacker','Proof that code can’t be read','Encrypted network traffic','A replacement for server checks'],'It raises the cost of an attack. It can’t make one impossible.']]
};
{
const name=location.pathname.split('/').pop().replace(/\.html$/,''),Q=QUIZ[name],page=PAGES.find(p=>p.url.endsWith('/'+name+'.html'));
const last=document.querySelector('section:last-of-type'),box=document.createElement('section');box.id='quiz';if(!last.classList.contains('pan'))box.className='pan';last.after(box);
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
