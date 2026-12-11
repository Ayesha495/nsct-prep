NSCT.course({id:'sec', name:'Information Security', short:'Sec', section:1,
intro:String.raw`"Secure engineering" is one of the ten industry competencies the paper tags. Expect AI-generated code with a planted vulnerability, crypto choices ("which key signs, which encrypts?"), access-control models, and risk arithmetic. The trick is usually picking the control that fixes the **root cause**, not one that only hides the symptom.`,
lessons:[
['Foundations and design principles', String.raw`
## Goals: the CIA triad (+2)
| Goal | Violated when | Example |
|---|---|---|
| **Confidentiality** | someone unauthorised **reads** data | a staff member browses patient records |
| **Integrity** | data is **changed** without authorisation | marks altered in transit |
| **Availability** | authorised users **can't access** the service | a DDoS on the admissions portal |
| Authenticity | you can't be sure who sent it | a spoofed email from "the VC" |
| Non-repudiation | the sender can deny sending it | a customer denies placing an order |

## Vocabulary
- **Asset**: something of value. **Vulnerability**: a weakness. **Threat**: a potential cause of harm. **Exploit**: a way of using a vulnerability. **Risk** ≈ likelihood × impact. **Control**: a countermeasure.
- Control types: preventive, detective, corrective; administrative, technical, physical.

## Security design principles (Saltzer & Schroeder and friends)
| Principle | Meaning | Violation |
|---|---|---|
| **Least privilege** | grant only the rights needed | a reporting service's DB account can DROP tables |
| **Fail-safe defaults** | default is deny; access must be explicitly granted | a firewall that allows everything unless blocked |
| Economy of mechanism | keep it simple and small | a 10,000-line home-made auth system |
| **Complete mediation** | check **every** access, not just the first | authorisation checked only on the menu, not the API |
| **Open design** | security must not depend on a secret algorithm (Kerckhoffs) | "our custom secret cipher" |
| Separation of privilege / duties | require two conditions or people | one clerk can both create and approve payments |
| Least common mechanism | minimise shared resources | one shared admin account |
| Psychological acceptability | security must be usable | password rules so harsh users write passwords down |
| **Defence in depth** | layered controls | WAF + parameterised queries + least-privilege DB user |
`],
['Cryptography: symmetric, asymmetric and keys', String.raw`
## Symmetric (secret-key)
One shared key encrypts and decrypts. **Fast**, good for bulk data. Algorithms: **AES** (128/192/256-bit keys; the standard); DES (56-bit, broken); 3DES (legacy).
- **Key distribution problem**: n people need **n(n−1)/2** pairwise keys (100 people → 4,950).
- Modes of operation: **ECB** encrypts each block independently, so **identical plaintext blocks give identical ciphertext** and patterns leak. Never use it. Use CBC (with a random IV) or, better, **GCM** (encryption + integrity: authenticated encryption).

## Asymmetric (public-key)
Each party has a **key pair**: a public key (shared freely) and a private key (kept secret). RSA, ECC; Diffie-Hellman for key exchange. **Slow**, so it's used for small data: keys and signatures. n people need only n key pairs.
| Goal | Sender uses | Receiver uses |
|---|---|---|
| **Confidentiality** (only Sara can read) | **Sara's public key** to encrypt | Sara's private key to decrypt |
| **Digital signature** (proves Ali sent it) | **Ali's private key** to sign | Ali's public key to verify |

## Hybrid encryption (how TLS/HTTPS works)
Asymmetric crypto (or DH key exchange) sets up a random **symmetric session key**; AES then encrypts the actual traffic. This gets the convenience of public keys and the speed of symmetric ciphers.

## Key management and PKI
- Generate keys with secure randomness; store them in protected stores (HSM, key vault), never in source code; rotate them; revoke compromised ones.
- A **certificate** binds a **public key to an identity**, signed by a **Certificate Authority (CA)**. Browsers trust a chain: root CA → intermediate → site certificate. Revocation: CRL/OCSP.
- Diffie-Hellman alone doesn't authenticate the other side, so it's vulnerable to man-in-the-middle unless combined with certificates/signatures.
`],
['Hashes, MACs, signatures and passwords', String.raw`
## Cryptographic hash functions
Map any input to a fixed-size digest (SHA-256 → 256 bits). **One-way**, not encryption: there's no key and no "decrypt".
| Property | Meaning |
|---|---|
| Pre-image resistance | given h, you can't find any m with H(m) = h |
| Second pre-image resistance | given m₁, you can't find m₂ ≠ m₁ with the same hash |
| **Collision resistance** | you can't find **any** two different inputs with the same hash |
| Avalanche effect | changing 1 input bit changes ~half the output bits |
MD5 and SHA-1 are broken for collision resistance. Use SHA-256/SHA-3.

## Integrity and authenticity
| Tool | Gives | Key |
|---|---|---|
| Plain hash | detects accidental change only. An attacker can modify the data **and recompute the hash** | none |
| **MAC / HMAC** | integrity + authenticity between parties who **share a secret key**; fast | shared symmetric key |
| **Digital signature** | integrity + authenticity + **non-repudiation** | signer's private key |
HMAC gives **no non-repudiation**: both sides hold the key, so either could have produced the tag.

## Password storage
- Never store plaintext or encrypted passwords. Store a **salted, slow** hash: **bcrypt, scrypt, Argon2, PBKDF2**.
- **Salt**: random, unique per user, stored with the hash. It defeats precomputed **rainbow tables** and makes identical passwords hash differently.
- **Slow** (work factor): turns billions of guesses per second into thousands.
- Plain SHA-256(password) is *fast* and unsalted, which is wrong even though SHA-256 itself is "secure".
`],
['Authentication and access control', String.raw`
## Authentication factors
**Something you know** (password, PIN, security question), **have** (phone OTP, hardware key, smart card), **are** (fingerprint, face).
**MFA** needs factors from **different categories**. Password + security question is still single-factor (both are knowledge).
Good practice: rate limiting and lockout, no credentials in URLs, secure session cookies («HttpOnly», «Secure», «SameSite»), new session ID at login (prevents session fixation), short timeouts.

## Authorisation (access control) models
| Model | Who decides | Example |
|---|---|---|
| **DAC** (discretionary) | the **owner** grants access | file permissions you set on your own files |
| **MAC** (mandatory) | a central **policy with labels/clearances**; users can't override | military classification |
| **RBAC** (role-based) | permissions attach to **roles**; users get roles | nurse, doctor, admin in a hospital |
| ABAC (attribute-based) | rules on attributes (time, location, department) | "doctors may view records of their own ward during their shift" |

## Bell-LaPadula (confidentiality, a MAC model)
- **Simple security property: no read up** (a Secret user can't read Top Secret).
- ***-property: no write down** (a Secret user can't write to Confidential, which would leak secrets downward).
- So a Secret user can read Secret/Confidential and write Secret/Top Secret.
**Biba** is the integrity mirror image: no read down, no write up. **Clark-Wilson**: integrity through well-formed transactions and separation of duties.

## Implementations
Access control matrix → stored by column as **ACLs** (per object: who may access it) or by row as **capabilities** (per subject: what it may access).
`],
['Software security, malware and database security', String.raw`
Most real breaches are ordinary bugs. Spot these in code:

| Vulnerability | Planted code looks like | Fix (root cause) |
|---|---|---|
| **SQL injection** | «"... WHERE user = '" + u + "'"»; input «admin' --» comments out the password check | **parameterised queries / prepared statements**; also least-privilege DB accounts |
| **XSS** (cross-site scripting) | user input inserted into HTML unescaped («<script>» in a comment) | **context-aware output encoding**, Content-Security-Policy |
| **CSRF** | a logged-in user visits an evil site that auto-submits a form to «bank.pk/transfer»; the browser sends the session cookie | **anti-CSRF tokens**, «SameSite» cookies, re-authentication for sensitive actions |
| **Broken access control / IDOR** | «/api/invoices/1043» → change it to 1044 and see another customer's invoice | **server-side ownership check on every request** (complete mediation) |
| **Buffer overflow** | «char buf[16]; strcpy(buf, input);» | bounded copies, safe languages; mitigations: stack canaries, ASLR, DEP/NX |
| Hard-coded secrets | «API_KEY = "sk_live..."» in the repo | **revoke and rotate** the key (it's in the git history forever), load from env/secret manager |
| Insecure deserialization | unpickling/deserialising untrusted data | don't; use data-only formats (JSON) with validation |
| Security misconfiguration | default passwords, debug mode in production, verbose errors | hardening, configuration review |
| Vulnerable components | outdated libraries | dependency scanning, patching |
These map onto the **OWASP Top 10**. Fixes that don't work: "hide the ID by using POST", "Base64-encode the key", "client-side JavaScript validation only", "make the repo private" (the key was already exposed).

## Malware
| Type | Defining trait |
|---|---|
| Virus | attaches to a host file; spreads when the file runs |
| **Worm** | **self-replicates across networks with no user action** |
| Trojan | looks legitimate but hides a malicious function |
| **Ransomware** | encrypts data and demands payment. Best recovery: **offline/immutable, tested backups** |
| Spyware / keylogger | steals information |
| Rootkit | hides itself deep in the OS |
| Botnet | many compromised hosts under remote control (used for **DDoS**) |

## Database security
Least-privilege accounts per application, parameterised queries, encryption at rest and in transit, auditing, masking sensitive fields, and **inference control** (aggregate statistics that reveal individuals).
`],
['Network security', String.raw`
## Firewalls
| Type | Inspects | Can't |
|---|---|---|
| Packet filter (stateless) | IPs, ports, protocol per packet | track connections or see payload |
| **Stateful** | also tracks connection state; automatically allows replies | inspect application content |
| Application proxy / gateway | full application protocol | (slower) |
| **WAF** (web application firewall) | **HTTP requests**: blocks SQLi/XSS patterns | replace secure code |
A **DMZ** holds public servers (web, mail) between the external and internal firewalls. Rules should be **default deny**.

## IDS vs IPS
- **IDS** detects and **alerts** (passive, often fed a copy of the traffic). **IPS** sits **inline** and **blocks**.
- **Signature-based**: matches known patterns; few false positives, **misses zero-days**.
- **Anomaly-based**: learns normal behaviour; **can catch new attacks**, but produces **more false positives**.
- False positive = an alarm on benign traffic. False negative = a missed attack (the more dangerous one).

## Other controls and attacks
- **TLS** encrypts and authenticates connections (HTTPS). **VPN** creates an encrypted tunnel over an untrusted network (IPsec, TLS-based).
- **DoS** = one source overwhelms a target; **DDoS** = many sources (a botnet). Mitigations: rate limiting, scrubbing services, CDNs, autoscaling.
- Spoofing (IP/ARP/DNS), man-in-the-middle, sniffing on open Wi-Fi, phishing (the most common entry point; train users, use MFA).
`],
['Policy, risk, law, ethics and privacy', String.raw`
## Security policy
Management states what must be protected and the rules (acceptable use, passwords, backups, incident response). **Formation**: assess the risks → write the policy → approve. **Enforcement**: technical controls, audits, training, sanctions.

## Risk assessment
Identify assets → threats → vulnerabilities → likelihood and impact → treatment: **mitigate, transfer** (insurance), **avoid**, or **accept**.
Quantitative formulas:
- **SLE** (single loss expectancy) = asset value × exposure factor.
- **ALE** (annualised loss expectancy) = SLE × **ARO** (annual rate of occurrence).
- A control is justified if its yearly cost < the reduction in ALE.
Example: a server worth Rs 2,000,000, exposure factor 25% → SLE Rs 500,000; ARO 0.4 → **ALE Rs 200,000/year**. A control costing Rs 300,000/year isn't justified on cost alone.

## Cybercrime, law and ethics
Cybercrime: unauthorised access, data theft, fraud, identity theft, cyberstalking, child abuse material. In Pakistan, the **Prevention of Electronic Crimes Act (PECA) 2016** defines such offences; personal data protection rules and telecom regulator rules also apply (as the official Part B scenario notes). Professional codes (ACM/IEEE): avoid harm, be honest, respect privacy, disclose vulnerabilities responsibly, and don't access systems without authorisation, even "to test" them.

## Privacy and anonymity
- Collect the minimum (**data minimisation**), state the purpose, get consent, limit retention.
- **Removing names isn't anonymisation**: date of birth + gender + postal code can re-identify most people. Techniques: generalisation and suppression for **k-anonymity** (each record indistinguishable from k−1 others), pseudonymisation, aggregation, differential privacy.
- Anonymity tools (Tor) protect users, but they're also abused, which is an ethical trade-off.
`],
['Traps checklist', String.raw`
1. **Encrypt with the recipient's public key; sign with your own private key.**
2. Hashing ≠ encryption. Plain hash ≠ authenticity (anyone can recompute it).
3. **HMAC has no non-repudiation**; only signatures do.
4. Passwords: **salted + slow** hash, not encrypted, not plain SHA-256.
5. ECB leaks patterns.
6. MFA needs **different factor types**.
7. BLP: **no read up, no write down**.
8. Fix SQLi with **parameterised queries**, XSS with **output encoding**, CSRF with **tokens/SameSite**, IDOR with **server-side authorisation**.
9. A leaked key must be **revoked/rotated**; deleting the commit isn't enough.
10. **Worm** needs no user action; a virus needs a host.
11. Anomaly IDS catches zero-days but has more false positives.
12. **ALE = SLE × ARO**; compare it with the control's cost.
13. Pick the **principle** precisely: default deny = fail-safe defaults; too many rights = least privilege; secret algorithm = violates open design.
`]
],
qs:[
['e',"Attackers flood a university admissions portal with traffic on the last day, so genuine students can't submit forms. Which security goal is violated?",["Availability","Confidentiality","Integrity","Non-repudiation"],0,"Nobody's data was read or changed; legitimate users simply can't use the service. That's an attack on availability (a DoS/DDoS)."],
['e',"A hospital clerk with database access browses patients' HIV test results out of curiosity. Which goal is violated?",["Confidentiality","Availability","Integrity","Authenticity"],0,"Data was read by someone without a legitimate need, even though the system let them in. That's a confidentiality breach (and a least-privilege failure)."],
['e',"A 5 GB nightly database backup must be encrypted quickly before it's uploaded. What should be used?",["AES-256 symmetric encryption","RSA-2048 to encrypt the whole file","SHA-256 hashing of the file","Base64 encoding of the file"],0,"Symmetric ciphers like AES are fast enough for bulk data. RSA is far too slow and size-limited for gigabytes. A hash can't be reversed to recover the backup. Base64 is an encoding, not encryption."],
['m',"100 employees must each be able to talk privately with every other employee using symmetric keys only. How many keys are needed?",["4,950","100","200","10,000"],0,"One key per pair: n(n−1)/2 = 100 × 99 / 2 = 4,950. With public-key crypto, 100 key pairs would be enough, which is why asymmetric crypto solves the key-distribution problem."],
['m',"Ali sends Sara a contract and wants Sara to be able to prove that Ali sent it, unaltered. How does the digital signature work?",["Ali signs with his private key; Sara verifies with his public key","Ali signs with Sara's public key; she verifies with her private key","Ali signs with his public key; Sara verifies with his private key","Both sign and verify with one shared secret key"],0,"Only Ali holds his private key, so a valid signature proves it came from him. Anyone can verify with his public key. Using Sara's public key gives confidentiality, not proof of authorship."],
['e',"Ali wants only Sara to be able to read his message. With which key should he encrypt it?",["Sara's public key","Ali's private key","Ali's public key","Sara's private key"],0,"Anything encrypted with Sara's public key can only be decrypted with Sara's private key, which only she has. Encrypting with Ali's private key lets *anyone* decrypt it (that's signing)."],
['m',"Why doesn't HTTPS encrypt all page data with RSA?",["RSA is slow; it only sets up a fast AES session key","RSA keys are too short to protect web traffic","RSA can only be used for signatures, never encryption","Browsers can't run RSA, so servers use AES only"],0,"Public-key operations are orders of magnitude slower and limited in message size. TLS uses them (or Diffie-Hellman) only to agree on a symmetric session key; AES/ChaCha then encrypts the traffic."],
['m',"An AI assistant generated this password-storage code for a student portal. What is the main problem?",["Fast and unsalted: use salted, slow bcrypt or Argon2","SHA-256 can be reversed, so use AES instead","Hashing is fine; only a length check is missing","Hashing is useless; store passwords in plaintext"],0,"SHA-256 is designed to be fast, and without a per-user salt, identical passwords share hashes and rainbow tables work. Attackers can test billions of guesses per second. Passwords need a salted, deliberately slow hash. Hashes aren't reversible, and passwords must never be stored encrypted or in plaintext.",String.raw`
import hashlib
def save_user(username, password):
    h = hashlib.sha256(password.encode()).hexdigest()
    db.execute("INSERT INTO users VALUES (?, ?)", (username, h))`],
['h',"Which hash-function property means it's infeasible to find **any** two different inputs with the same digest?",["Collision resistance","Pre-image resistance","Second pre-image resistance","Avalanche effect"],0,"Collision resistance: no pair (m₁, m₂) of your choosing hashes the same. Second pre-image resistance fixes m₁ in advance and asks for a matching m₂. Pre-image resistance asks you to invert a given digest."],
['m',"Two banks share a secret key. Their settlement messages need integrity and sender authenticity, but not non-repudiation, and processing must be as fast as possible. What should they use?",["HMAC using the shared key","An RSA digital signature","SHA-256 appended to each message","AES in ECB mode"],0,"HMAC gives integrity and authenticity cheaply to parties that share a key. A plain hash can be recomputed by an attacker who alters the message. RSA signatures work but are slower, and non-repudiation wasn't required. ECB encryption doesn't give integrity."],
['h',"An online shop's customer later denies placing an order. Which mechanism lets the shop prove that the customer placed it?",["A digital signature using the customer's private key","An HMAC keyed with a secret shared with the shop","TLS encryption on the order submission","A SHA-256 hash stored alongside the order"],0,"Only a signature made with a key that *only* the customer holds gives **non-repudiation**. With an HMAC the shop holds the same key and could have produced the tag itself. TLS protects data in transit, and a stored hash proves nothing about who made the order."],
['m',"An image is encrypted with AES in ECB mode, and the outline of the picture is still visible in the ciphertext. Why?",["ECB encrypts identical blocks to identical output","AES is broken for images larger than 1 MB","The key was too short for an image file","ECB stores the original image as metadata"],0,"ECB encrypts every block independently with the same key, so repeated plaintext patterns produce repeated ciphertext patterns. CBC with a random IV or GCM breaks this link. AES itself isn't broken."],
['e',"Which login setup is genuine multi-factor authentication?",["A password plus a one-time code from a phone","A password plus a security question","Two different passwords, entered one after another","A password plus solving a CAPTCHA"],0,"MFA needs factors from different categories: a password (something you know) + a phone OTP (something you have). A security question is also 'know', so that's still a single factor. A CAPTCHA tests for humans, not for identity."],
['e',"In a hospital system, permissions are attached to 'Nurse', 'Doctor' and 'Pharmacist', and each staff member is assigned one of these. Which access-control model is this?",["RBAC (role-based)","DAC (discretionary)","MAC (mandatory)","ABAC (attribute-based)"],0,"Permissions attach to roles and users get roles: role-based access control. In DAC each owner grants access; MAC uses system-enforced labels; ABAC evaluates attributes such as time or location."],
['h',"Under Bell-LaPadula, a user cleared for **Secret** can:",["Read Confidential files and write Top Secret files","Read Top Secret files and write Confidential files","Read and write Secret files and nothing else","Write Confidential files and read Top Secret files"],0,"BLP protects confidentiality: **no read up** (Top Secret is off-limits) and **no write down** (Confidential is off-limits, since writing there could leak secrets). Reading down and writing up are both allowed."],
['m',"What is the correct fix for this login query generated by an AI assistant?",["Use a parameterised query with bound values","Double every quote using client-side JavaScript","Hash the username before running the query","Limit the username field to 20 characters"],0,"Concatenating input into SQL lets «admin' --» comment out the password check. Parameterised queries keep data separate from SQL code. Client-side escaping can be bypassed, and length limits still allow short payloads.",String.raw`
query = ("SELECT * FROM users WHERE username = '" + u +
         "' AND pwd = '" + p + "'")
cursor.execute(query)`],
['m',"A course forum stores comments and displays them as raw HTML. A student posts a comment containing a «<script>» that steals the session cookie of everyone who views it. What is this, and what's the primary fix?",["Stored XSS; encode output when rendering","SQL injection; use prepared statements","CSRF; add a CAPTCHA to the comment form","Buffer overflow; cap the comment length"],0,"The script is stored and later runs in other users' browsers: stored cross-site scripting. Encoding output for the HTML context (plus a Content-Security-Policy, and «HttpOnly» cookies) stops it. No SQL is involved."],
['h',"A user logged in to their bank visits a malicious page that silently submits a form to «bank.pk/transfer». The browser attaches the user's session cookie, and the transfer succeeds. What is the attack and the fix?",["CSRF; anti-CSRF tokens and SameSite cookies","XSS; escape all HTML output on the bank site","Session fixation; issue a new session ID at login","Clickjacking; send an X-Frame-Options header"],0,"The attacker makes the victim's browser send an authenticated request they didn't intend: cross-site request forgery. A secret per-form token that the attacker can't read, and SameSite cookies, stop it. No script runs on the bank's own pages, so it isn't XSS."],
['h',"A customer changes «/api/invoices/1043» to «/api/invoices/1044» and sees someone else's invoice. What is the vulnerability and the real fix?",["Broken access control; check ownership on the server","SQL injection; switch to parameterised queries","Weak encryption; upgrade the API to AES-256","Exposed IDs; send them via POST instead of GET"],0,"This is an insecure direct object reference: the server never checks that invoice 1044 belongs to the requester. Every request needs a server-side authorisation check. Hiding or obscuring IDs doesn't fix a missing check."],
['m',"What is the vulnerability in this C function, and which fix addresses the root cause?",["Overflow; copy with a size limit such as snprintf","Format-string bug; print with printf(\"%s\")","Integer overflow; declare buf as unsigned char","Memory leak; free buf before the function returns"],0,"«strcpy» copies until the NUL, with no bounds check, so input longer than 15 characters overwrites the stack (possibly the return address). Use bounded functions and validate the length. Stack canaries and ASLR are extra mitigations, not the fix. buf is on the stack, so there's nothing to free.",String.raw`
void greet(const char *input) {
    char buf[16];
    strcpy(buf, input);
    printf("Hello %s\n", buf);
}`],
['e',"Which malware type spreads across a network by itself, with no user opening a file?",["Worm","Virus","Trojan","Spyware"],0,"A worm self-replicates by exploiting network services. A virus needs a host file to be run; a trojan relies on the user being tricked into installing it."],
['e',"After a ransomware attack encrypts a company's file servers, what best ensures it can recover its data?",["Offline, regularly tested backups","Paying the ransom quickly for the key","A stronger Wi-Fi password for the office","Deleting the infected server's logs"],0,"Offline or immutable backups that ransomware can't reach, and that are actually tested by restoring, allow recovery without paying. Paying doesn't guarantee a working key and funds the attackers. Deleting logs destroys evidence."],
['m',"A web app is being hit with SQL-injection attempts hidden inside HTTP request bodies, and the code can't be patched until next week. What can block these at the network edge in the meantime?",["A web application firewall that inspects HTTP","A stateless packet filter that checks ports","A NAT router that hides internal addresses","A network switch configured with VLANs"],0,"Only a layer-7 device that parses HTTP can see injection payloads. Packet filters see only IPs and ports (port 443 must stay open anyway). It's a stopgap: the code still needs parameterised queries."],
['h',"A university wants a system that can flag a brand-new (zero-day) attack technique with no known pattern. Which IDS approach fits, and at what cost?",["Anomaly-based, at the cost of more false positives","Signature-based, because it has fewer false alarms","Signature-based, once the vendor updates its rules","Neither, because an IDS only sees encrypted traffic"],0,"Anomaly detection flags deviations from learned normal behaviour, so it can catch unknown attacks, but unusual legitimate behaviour also triggers alerts. Signatures only match attacks that are already known."],
['e',"How does an IPS differ from an IDS?",["An IPS sits inline and can block traffic","An IPS only analyses logs after the fact","An IDS can block but an IPS only alerts","An IPS works only on wireless networks"],0,"An intrusion prevention system sits in the traffic path and can drop malicious packets. An intrusion detection system watches (often a copy of the traffic) and raises alerts."],
['h',"A server is valued at Rs 2,000,000. A flood would destroy 25% of its value, and floods happen on average once every 2.5 years. A protective control costs Rs 300,000 per year and would eliminate the risk. Is it justified on cost alone?",["No: ALE is Rs 200,000, below the control's cost","Yes: ALE is Rs 500,000, above the control's cost","Yes: ALE is Rs 800,000, above the control's cost","Yes: ALE is Rs 200,000, so any control pays off"],0,"SLE = 2,000,000 × 0.25 = 500,000. ARO = 1/2.5 = 0.4. ALE = 500,000 × 0.4 = 200,000 per year. Spending 300,000 a year to prevent 200,000 a year of expected loss doesn't pay. (500,000 is the SLE, not the ALE.)"],
['m',"A new firewall is configured to block everything except the services explicitly listed. Which design principle is this?",["Fail-safe defaults","Defence in depth","Separation of privilege","Open design"],0,"Fail-safe defaults: access is denied unless explicitly granted, so a forgotten rule fails closed. Defence in depth is about multiple layers of control, not the default of any one of them."],
['e',"A nightly reporting job connects to the production database with an account that can also DROP tables. Which principle does this violate?",["Least privilege","Open design","Economy of mechanism","Psychological acceptability"],0,"The account has far more rights than reading for reports requires. If the job or its credentials are compromised, the damage could be catastrophic. Grant read-only access to the needed tables."],
['m',"A vendor says its app is secure because it uses a secret, custom encryption algorithm that nobody outside the company has seen. Which principle does this violate?",["Open design","Least privilege","Complete mediation","Separation of duties"],0,"Open design (Kerckhoffs's principle): security must rest on the secrecy of the key, not of the algorithm. Secret ciphers are usually weak and get reverse-engineered. Use vetted standards such as AES."],
['h',"A health department releases a 'de-identified' dataset with names and CNICs removed, but date of birth, gender and postal code kept. What is the risk, and what helps?",["Records can be re-identified; generalise for k-anonymity","None; removing direct identifiers makes it anonymous","Records can be re-identified; encrypt the whole file","None, as long as the data is only shared with researchers"],0,"Quasi-identifiers combined can single out most individuals when linked with other data. Generalising (age bands, a partial postal code) or suppressing values makes each record match at least k people. Encrypting doesn't help, because researchers need to read the data."],
['m',"A developer accidentally pushes «API_KEY = \"sk_live_...\"» to a public repository. What is the correct response?",["Revoke and rotate the key; load secrets from the environment","Delete the line in a new commit; the key is then safe","Make the repository private; that fully fixes it","Base64-encode the key so it's no longer readable"],0,"The key is already exposed (and stays in the git history), so it must be revoked and replaced. Then keep secrets out of the code (environment variables or a secrets manager). Base64 is trivially reversible."],
['m',"What does an X.509 certificate issued by a CA primarily do?",["Binds a public key to an identity, signed by the CA","Stores the site's private key so browsers can decrypt","Encrypts the web page content with the CA's key","Proves the site's server software is free of bugs"],0,"The CA's signature vouches that this public key belongs to this domain or organisation. Private keys never leave the owner, and certificates say nothing about whether the software is secure."],
['e',"Thousands of compromised IoT cameras simultaneously flood a payment gateway. What is this attack called?",["A distributed denial of service (DDoS)","A man-in-the-middle attack","A phishing campaign","A privilege escalation"],0,"Many sources (a botnet) overwhelming one target is a DDoS. A single-source flood would be a plain DoS."],
['m',"A payment API checks the user's permissions only when they open the 'Transfers' screen in the app. The API endpoints themselves don't check. An attacker calls the endpoint directly. Which principle was violated?",["Complete mediation","Fail-safe defaults","Least common mechanism","Psychological acceptability"],0,"Every access to a protected resource must be checked, on the server, every time. Checking only in the UI leaves the API itself unguarded. This is a complete-mediation failure, which in practice is broken access control."]
]});
