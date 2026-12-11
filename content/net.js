NSCT.course({id:'net', name:'Computer Networks', short:'Net', section:1,
intro:String.raw`The spec's own sample questions are networking calculations: transfer time and TCP throughput limited by window and RTT. Subnetting by hand is guaranteed. Learn the formulas, then drill the arithmetic without a calculator. Remember the printed assumptions: 1 MB = 10^6 bytes, 1 Mbps = 10^6 bits/s.`,
lessons:[
['Basics, switching and performance', String.raw`
## Network types and topologies
LAN (building), MAN (city), WAN (country/world), PAN (Bluetooth). Topologies: **bus** (one cable; a break kills it), **star** (central switch; the most common LAN layout; the hub is a single point of failure), ring, **mesh** (redundant links, expensive), tree, hybrid.

## Circuit vs packet switching
| | Circuit switching | Packet switching |
|---|---|---|
| Setup | a dedicated path reserved first | none; each packet is routed independently |
| Resources | reserved even when idle | shared (statistical multiplexing) |
| Delay | constant after setup | variable (queuing) |
| Best for | constant-rate voice (old telephone network) | **bursty data from many users** (the Internet) |

## Performance: the formulas
- **Transmission delay** = size (bits) ÷ bandwidth (bits/s). Pushing the bits onto the link.
- **Propagation delay** = distance ÷ signal speed (≈ 2 × 10^8 m/s in fibre/copper). Travel time.
- Plus **queuing** and **processing** delays at routers.
- **Throughput** is what you actually achieve (≤ bandwidth); the **bottleneck** link decides it.

**Always convert bytes to bits (×8).**
- 100 MB over 20 Mbps: 800 Mb ÷ 20 Mbps = **40 s** (the official sample question; 5 s is the bits/bytes trap).
- 2,000 km of fibre: 2 × 10^6 m ÷ 2 × 10^8 m/s = **10 ms**.
- 1 MB over 8 Mbps across 3,000 km: 1 s transmission + 15 ms propagation ≈ **1.015 s**.

**Bandwidth-delay product** = bandwidth × RTT = how many bits are "in flight" to keep the pipe full.
`],
['Layered architecture: OSI and TCP/IP', String.raw`
| OSI layer | TCP/IP layer | PDU | Job | Examples | Devices |
|---|---|---|---|---|---|
| 7 Application | Application | data/message | network services for apps | HTTP, DNS, SMTP, FTP, SSH | — |
| 6 Presentation | ↑ | | format, encryption, compression | TLS, JPEG | — |
| 5 Session | ↑ | | dialogues, checkpoints | | — |
| 4 Transport | Transport | **segment** (TCP) / datagram (UDP) | process-to-process delivery, ports, reliability | TCP, UDP | firewalls (L4) |
| 3 Network | Internet | **packet** | logical addressing, **routing** across networks | IP, ICMP | **router** |
| 2 Data link | Link | **frame** | node-to-node delivery, **MAC** addresses, error detection | Ethernet, Wi-Fi | **switch**, bridge |
| 1 Physical | ↓ | bits | signals on the medium | cables, radio | hub, repeater |

Mnemonic (top down): **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing.

**Encapsulation**: each layer adds its header on the way down (data → segment → packet → frame → bits) and strips it on the way up.

## Addresses at each layer
- Port numbers (transport) identify the **process**.
- IP addresses (network) identify the **host**; they stay the same end to end (unless NAT rewrites them).
- MAC addresses (data link) identify the **interface** on the local link; **they change at every router hop**.
`],
['Physical and data link layers', String.raw`
## Physical layer
Transmits bits: encoding (NRZ, Manchester), media (twisted pair, coax, fibre, wireless), bandwidth, noise.

## Data link layer
Framing, MAC addressing, error detection, medium access.
- **MAC address**: 48 bits, burned into the NIC, written as 6 hex pairs (AA:BB:CC:11:22:33). Broadcast is FF:FF:FF:FF:FF:FF.
- **Error detection**:
  - Single parity bit: detects an **odd** number of flipped bits. Two flips cancel out and go **undetected**.
  - Checksum.
  - **CRC** (cyclic redundancy check): polynomial division, very strong at catching burst errors. Used by Ethernet.
  - Detection ≠ correction. Hamming codes can *correct* single-bit errors.
- **ARP**: given an IP address on the **same LAN**, find its MAC address (broadcast "who has 10.0.0.5?"; the owner replies). For a remote IP, the host ARPs for its **default gateway's** MAC instead.

## Multiple access (sharing a medium)
| Protocol | Idea |
|---|---|
| ALOHA / slotted ALOHA | send any time and retry on collision (low efficiency: 18% / 37%) |
| **CSMA/CD** | listen first; **detect** a collision while sending; back off (classic wired Ethernet) |
| **CSMA/CA** | Wi-Fi: a radio **can't detect a collision while transmitting**, and the **hidden-terminal** problem exists, so it *avoids* collisions with random backoff, ACKs and optional RTS/CTS |
| Token passing | only the token holder transmits |

## LAN technologies and devices
- **Hub** (L1): repeats bits to every port; one collision domain.
- **Switch** (L2): learns MAC→port mappings and forwards frames only to the right port. **Each port is its own collision domain**; the whole switch is one broadcast domain.
- **Router** (L3): connects different networks and **separates broadcast domains**.
- **VLANs** split one switch into several broadcast domains.
- Wireless: 802.11 (Wi-Fi) with access points; security WPA2/WPA3.
`],
['IP addressing, subnetting and CIDR', String.raw`
## IPv4
32 bits, written as 4 decimal octets: 192.168.10.37. **Prefix /n** = the first n bits are the network part; the rest is the host part.
- Hosts per subnet = 2^(host bits) − 2 (minus the network address and the broadcast address).
- **Private ranges** (not routed on the Internet): **10.0.0.0/8**, **172.16.0.0 – 172.31.255.255 (/12)**, **192.168.0.0/16**. 127.0.0.0/8 is loopback.
- Old classes (for recognition): A 1–126 (/8), B 128–191 (/16), C 192–223 (/24), D multicast, E reserved.

## The subnetting method (no calculator)
Mask octet values: /25 = 128, /26 = 192, /27 = 224, /28 = 240, /29 = 248, /30 = 252.
**Block size** = 256 − mask octet (in the interesting octet).
| Prefix | Block size | Usable hosts |
|---|---|---|
| /24 | 256 | 254 |
| /25 | 128 | 126 |
| /26 | 64 | 62 |
| /27 | 32 | 30 |
| /28 | 16 | 14 |
| /29 | 8 | 6 |
| /30 | 4 | 2 (point-to-point links) |

Example: **172.16.45.130/27**. Block 32 → subnets start at 0, 32, 64, 96, **128**, 160 ... 130 falls in 128–159. Network = 172.16.45.**128**, broadcast = 172.16.45.**159**, usable hosts .129–.158.

Same subnet? 10.1.1.20/28 and 10.1.1.35/28: block 16 → 20 is in 16–31 and 35 is in 32–47. **Different subnets**, so the traffic must go through a router.

Choosing a mask: "at least 50 hosts per subnet, as many subnets as possible" → you need 6 host bits (62 hosts) → **/26 = 255.255.255.192**.

## CIDR and aggregation (supernetting)
Classless addressing: any prefix length. Routes can be summarised: 192.168.4.0/24 … 192.168.7.0/24 are 4 = 2² networks, so drop 2 bits → **192.168.4.0/22** (works because 4 is a multiple of 4).

## NAT
Private hosts share one public IP. **PAT/NAT overload** maps (private IP, port) ↔ (public IP, unique port). It conserves IPv4 addresses and hides internal hosts, but breaks true end-to-end connectivity.

## IPv6
**128-bit** addresses in hex (2001:db8::1, where «::» compresses a run of zeros). No broadcast (uses multicast/anycast), a simplified header with **no header checksum**, autoconfiguration (SLAAC), and a vast address space (NAT not needed). Transition: dual stack, tunnelling.

## ICMP
Error and diagnostic messages: «ping» (echo request/reply), «traceroute» (uses TTL expiry), destination unreachable.
`],
['Routing', String.raw`
A router forwards each packet by looking up the destination IP in its routing table, using **longest prefix match**: among all matching entries, the **most specific** (longest prefix) wins. The default route 0.0.0.0/0 matches everything and is the last resort.

Example table: 10.0.0.0/8 → A, 10.1.0.0/16 → B, 10.1.2.0/24 → C, 0.0.0.0/0 → D.
- Destination 10.1.2.9 → **C**.
- Destination 10.1.3.7 → **B** (10.1.2.0/24 doesn't contain 10.1.3.x).
- Destination 11.0.0.1 → **D**.

## Static vs dynamic routing
Static: configured by hand (small networks, default routes). Dynamic: routers exchange information.
| Type | How | Example | Weakness |
|---|---|---|---|
| **Distance vector** | share your whole table with **neighbours**; Bellman-Ford | RIP (metric = hop count, max 15) | slow convergence, **count-to-infinity** (fixes: split horizon, poison reverse) |
| **Link state** | flood link info to **all** routers; each runs **Dijkstra** | OSPF | more CPU and memory |
| Path vector | between autonomous systems, policy-based | BGP (the Internet's inter-ISP protocol) | complex |

Interior routing (IGP: RIP, OSPF) works inside one organisation; exterior (EGP: BGP) between organisations.
`],
['Transport layer: TCP and UDP', String.raw`
**Ports** identify processes: 0–1023 well-known. A **socket** = (IP, port); a TCP connection is identified by (src IP, src port, dst IP, dst port).

| | TCP | UDP |
|---|---|---|
| Connection | connection-oriented (handshake) | connectionless |
| Reliability | ordered, acknowledged, retransmitted | none: packets can be lost, duplicated or reordered |
| Flow/congestion control | yes | no |
| Header | 20+ bytes | 8 bytes |
| Use | web, email, file transfer, **banking/APIs** | **live voice/video**, gaming, DNS queries, streaming telemetry |

For live video, a lost frame is better **skipped** than retransmitted late, so UDP (often with application-level logic, e.g. QUIC/RTP) is used.

## Connection management
**Three-way handshake**: client **SYN** → server **SYN-ACK** → client **ACK**. Teardown uses FIN/ACK in each direction (four segments). A SYN flood exploits half-open connections.

## Flow control (protect the receiver)
**Sliding window**: the receiver advertises a window (rwnd) of bytes it can accept; the sender can have at most that many unacknowledged bytes outstanding.
- Throughput ≤ **window ÷ RTT**. A 64,000-byte window with a 100 ms RTT gives at most 640,000 bytes/s = **5.12 Mbps**, even on a 100 Mbps link. (This is the spec's "TCP throughput limited by window size and RTT" example.) Fix: window scaling.
- **Stop-and-wait** (window of 1 frame): utilisation = Tt ÷ (Tt + RTT). A 1,000-byte frame on 1 Mbps (Tt = 8 ms) with a 32 ms RTT → 8 / 40 = **20%**.
- Go-Back-N resends everything after a loss; Selective Repeat resends only the lost segment.

## Congestion control (protect the network)
The sender keeps a congestion window (cwnd); it sends min(cwnd, rwnd).
- **Slow start**: cwnd starts at 1 MSS and **doubles every RTT** until it reaches ssthresh (1 → 2 → 4 → 8 → 16 is 4 RTTs).
- **Congestion avoidance (AIMD)**: then +1 MSS per RTT (additive increase).
- **Timeout**: ssthresh = cwnd/2, **cwnd = 1 MSS**, back to slow start.
- **3 duplicate ACKs** (Reno fast retransmit/recovery): ssthresh = cwnd/2, cwnd = ssthresh (halved, not reset to 1).
`],
['Application layer and trends', String.raw`
| Protocol | Port | Transport | Purpose |
|---|---|---|---|
| HTTP / **HTTPS** | 80 / **443** | TCP (HTTP/3 over QUIC/UDP) | web |
| **DNS** | **53** | UDP (TCP for large responses) | name → IP |
| DHCP | 67/68 | UDP | automatic IP configuration |
| SMTP | 25 (587 for submission) | TCP | **send** mail |
| POP3 / IMAP | 110 / 143 | TCP | **retrieve** mail (IMAP keeps it on the server) |
| FTP | 20/21 | TCP | file transfer (unencrypted) |
| **SSH** | **22** | TCP | secure remote shell |
| Telnet | 23 | TCP | insecure remote shell |

## DNS
A hierarchy: root → TLD (.pk, .com) → authoritative servers. Resolvers **cache** answers for their TTL. Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail server), NS.

## DHCP: DORA
**D**iscover (client broadcasts) → **O**ffer → **R**equest → **A**cknowledge. It provides the IP address, mask, gateway, DNS server and lease time.

## HTTP
Request/response and **stateless**: cookies and sessions add state. Methods: GET (read), POST (create), PUT (replace), PATCH, DELETE. Status codes: **2xx** success (200 OK, 201 Created), **3xx** redirect (301 moved permanently), **4xx client error** (400 bad request, 401 unauthenticated, 403 forbidden, 404 not found), **5xx server error** (500 internal error, 503 unavailable). HTTPS = HTTP over TLS.

## Latest trends
- **SDN**: separates the **control plane** (a central controller decides routes) from the **data plane** (switches just forward).
- NFV (network functions as software), CDNs (content cached near users), 5G, IoT, edge computing, cloud networking, zero-trust networking.
`],
['Traps checklist', String.raw`
1. **Bytes → bits (×8)** before dividing by Mbps. 1 MB = 10^6 bytes here.
2. **Transmission ≠ propagation** delay: size/bandwidth vs distance/speed.
3. **Usable hosts** = 2^h − 2; the network and broadcast addresses aren't usable.
4. Find the subnet with the **block size** (256 − mask octet).
5. **Longest prefix match**, not first match or the default route.
6. **MAC changes per hop; IP stays** (without NAT).
7. **Switch** = L2 = collision domain per port; **router** = L3 = separates broadcast domains.
8. **Throughput ≤ window/RTT**, regardless of link speed.
9. **Timeout** → cwnd 1; **3 duplicate ACKs** → cwnd halved.
10. Wi-Fi uses CSMA/**CA** (it can't detect collisions); wired Ethernet uses CSMA/CD.
11. Parity misses **even** numbers of bit flips.
12. UDP for real-time media; TCP for anything that must arrive intact.
13. 172.16–**31** is private; 172.32 isn't.
`]
],
qs:[
['e',"About how long does it take to transmit a 25 MB file over a 10 Mbps link? Ignore propagation and overhead (1 MB = 10^6 bytes).",["20 seconds","2.5 seconds","25 seconds","200 seconds"],0,"25 MB = 200 megabits. 200 Mb ÷ 10 Mbps = 20 s. 2.5 s forgets the ×8 conversion from bytes to bits."],
['e',"A signal travels through 2,000 km of fibre at 2 × 10^8 m/s. What is the propagation delay?",["10 ms","1 ms","100 ms","0.1 ms"],0,"2 × 10^6 m ÷ 2 × 10^8 m/s = 10^−2 s = 10 ms. Propagation depends only on distance and signal speed, not on bandwidth."],
['m',"A 1 MB file is sent over an 8 Mbps link that runs 3,000 km at 2 × 10^8 m/s. Ignoring queuing, how long until the last bit arrives?",["About 1.015 s","About 0.125 s","About 15 ms","About 8.015 s"],0,"Transmission = 8 × 10^6 bits ÷ 8 × 10^6 bps = 1 s. Propagation = 3 × 10^6 m ÷ 2 × 10^8 m/s = 15 ms. Total ≈ 1.015 s. 0.125 s divides bytes by bits per second; 8.015 s multiplies by 8 twice."],
['h',"A TCP connection has a 64,000-byte window and a 100 ms RTT, on a 100 Mbps link. What is the maximum throughput?",["About 5.1 Mbps","About 100 Mbps","About 0.64 Mbps","About 51 Mbps"],0,"At most one window per RTT: 64,000 bytes ÷ 0.1 s = 640,000 bytes/s × 8 = 5.12 Mbps. The link speed isn't the bottleneck here. 0.64 Mbps forgets ×8; 51 Mbps uses 10 ms."],
['e',"How many usable host addresses does a /26 subnet have?",["62","64","30","126"],0,"32 − 26 = 6 host bits → 2^6 = 64 addresses, minus the network and broadcast addresses = 62. 64 forgets those two; 30 is a /27; 126 is a /25."],
['m',"From one /24, you need subnets with **at least 50 hosts each**, and as many subnets as possible. Which mask fits?",["255.255.255.192","255.255.255.224","255.255.255.128","255.255.255.240"],0,"50 hosts need 6 host bits (62 usable); 5 bits give only 30. 6 host bits = /26 = 255.255.255.192, giving 4 subnets. /25 works but gives only 2 subnets; /27 can't fit 50 hosts."],
['h',"What is the broadcast address of the subnet that contains 172.16.45.130/27?",["172.16.45.159","172.16.45.127","172.16.45.191","172.16.45.255"],0,"/27 → block size 32 in the last octet: 0, 32, 64, 96, 128, 160... 130 falls in 128–159, so the broadcast (the last address) is .159. .255 assumes a /24; .127 is the previous block's broadcast."],
['m',"Host A is 10.1.1.20/28 and host B is 10.1.1.35/28, both on one switch. Can they talk without a router?",["No: different subnets, so a router is needed","Yes: same subnet, direct through the switch","Yes: both begin with 10.1.1, so same subnet","Neither address is valid: /28 isn't allowed"],0,"/28 has block size 16: A is in 16–31 and B is in 32–47. Each host sees the other as off-subnet and sends to its default gateway. Classless (CIDR) addressing allows /28 anywhere."],
['h',"Four routes, 192.168.4.0/24 through 192.168.7.0/24, are to be summarised as one route. What is the shortest correct summary?",["192.168.4.0/22","192.168.4.0/23","192.168.0.0/21","192.168.4.0/24"],0,"Four contiguous /24s that start on a multiple of 4 (4, 5, 6, 7) collapse into one /22 (2 fewer prefix bits). A /23 covers only 4–5. 192.168.0.0/21 also covers them but includes 0–3 as well, so it's not exact."],
['m',"Which address is a private IPv4 address?",["172.20.5.4","172.32.0.1","192.169.1.1","11.0.0.1"],0,"Private ranges: 10/8, **172.16.0.0–172.31.255.255**, 192.168/16. 172.20 is inside the 172.16–31 range. 172.32 is just outside it, and 192.169 isn't 192.168."],
['e',"A laptop knows its printer's IP address on the same LAN but needs the printer's MAC address. Which protocol finds it?",["ARP","DNS","DHCP","ICMP"],0,"ARP broadcasts 'who has this IP?' and the owner replies with its MAC. DNS maps names to IPs, DHCP hands out IPs, and ICMP carries errors and pings."],
['e',"Which device forwards frames by MAC address and gives each port its own collision domain?",["Switch","Hub","Router","Repeater"],0,"A switch is a layer-2 device that learns MAC-to-port mappings. A hub repeats bits to every port (one shared collision domain). A router works on IP addresses at layer 3."],
['m',"A packet travels from a laptop through two routers to a web server, with no NAT. Which addresses stay the same along the whole path?",["The source and destination IP addresses","The source and destination MAC addresses","Both the MAC and the IP addresses","Neither; routers rewrite both of them"],0,"IP addresses identify the end hosts and stay the same. MAC addresses only identify the interfaces on each link, so every router writes a new source and destination MAC for the next hop."],
['m',"A sports app streams live cricket to millions. Latency must stay low, and a lost frame is better skipped than resent. Which transport fits best?",["UDP","TCP","SMTP over TCP","ICMP"],0,"TCP's retransmissions and head-of-line blocking delay everything behind a lost packet, which is bad for live media. UDP (often with RTP/QUIC on top) lets the app skip losses."],
['e',"What is the correct order of the TCP three-way handshake?",["SYN → SYN-ACK → ACK","SYN → ACK → SYN-ACK","ACK → SYN → SYN-ACK","SYN → SYN → ACK-ACK"],0,"The client sends SYN, the server answers SYN-ACK (acknowledging the client's SYN and sending its own), and the client sends ACK."],
['e',"Which protocol-to-port pairing is correct?",["DNS uses port 53","HTTPS uses port 80","SSH uses port 21","SMTP uses port 110"],0,"DNS = 53. HTTPS = 443 (80 is plain HTTP). SSH = 22 (21 is FTP control). SMTP = 25/587 (110 is POP3)."],
['m',"In what order are the four DHCP messages exchanged when a laptop joins a network?",["Discover, Offer, Request, Acknowledge","Request, Offer, Discover, Acknowledge","Discover, Request, Offer, Acknowledge","Offer, Discover, Request, Acknowledge"],0,"DORA: the client broadcasts Discover, servers Offer, the client Requests one offer, and the server Acknowledges with the lease."],
['m',"Why does Wi-Fi use CSMA/CA instead of the CSMA/CD used by classic wired Ethernet?",["A radio can't hear collisions while sending","Wireless links have no collisions at all","CSMA/CD needs fibre optic cable","CSMA/CA gives higher raw bandwidth"],0,"A radio transmitting at full power can't detect other signals at the same time, and hidden terminals can't hear each other at all. So Wi-Fi avoids collisions (random backoff, ACKs, RTS/CTS) instead of detecting them."],
['h',"A TCP sender has cwnd = 16 MSS when a **retransmission timeout** occurs. What are ssthresh and cwnd afterwards?",["ssthresh 8, cwnd 1 MSS","ssthresh 16, cwnd 8 MSS","ssthresh 8, cwnd 8 MSS","ssthresh 32, cwnd 1 MSS"],0,"On a timeout, ssthresh = cwnd/2 = 8, and cwnd drops to 1 MSS (slow start again). 'ssthresh 8, cwnd 8' is the response to **3 duplicate ACKs** (fast recovery), not to a timeout."],
['m',"In slow start, cwnd starts at 1 MSS and ssthresh is 16. With no losses, how many RTTs until cwnd reaches 16?",["4","16","8","5"],0,"cwnd doubles every RTT: 1 → 2 → 4 → 8 → 16 is four doublings. 16 would be additive (+1 per RTT) growth, which only starts after ssthresh."],
['e',"At which OSI layer does a router mainly operate?",["Network (layer 3)","Data link (layer 2)","Transport (layer 4)","Physical (layer 1)"],0,"Routers forward packets between networks using IP addresses: layer 3. Switches work at layer 2 and hubs at layer 1."],
['e',"What is the protocol data unit called at the data link layer?",["Frame","Packet","Segment","Bit"],0,"Transport → segment, network → packet, data link → frame, physical → bits."],
['h',"A router's table: 10.0.0.0/8 → A, 10.1.0.0/16 → B, 10.1.2.0/24 → C, 0.0.0.0/0 → D. Where is a packet for 10.1.3.7 sent?",["B (10.1.0.0/16)","C (10.1.2.0/24)","A (10.0.0.0/8)","D (the default route)"],0,"10.1.3.7 matches /8 and /16, but not 10.1.2.0/24 (which covers only 10.1.2.x). The longest matching prefix wins → B."],
['m',"Which kind of routing protocol suffers from the count-to-infinity problem?",["Distance-vector protocols such as RIP","Link-state protocols such as OSPF","Path-vector BGP between ISPs","Static routes configured by hand"],0,"Distance-vector routers only know what their neighbours claim, so after a failure bad news spreads slowly as the hop count creeps up. Link-state routers have the full topology and run Dijkstra themselves."],
['m',"Data is protected by a single even-parity bit. During transmission, two bits flip. What happens?",["Not detected: two flips keep parity","Detected: any error changes the parity","Detected and corrected automatically","Detected only if the flips are adjacent"],0,"Each flip changes the count of 1s by one; two flips restore the original parity, so the check passes. One parity bit detects only odd numbers of errors and corrects nothing."],
['m',"Thousands of users send short, bursty bursts of traffic. Which switching approach uses the link capacity best?",["Packet switching","Circuit switching","Message switching on tape","Dedicated leased lines per user"],0,"Packet switching shares the link statistically: idle users consume nothing. Circuit switching reserves capacity per user even while they're silent, wasting most of it for bursty traffic."],
['m',"Which statement about IPv6 is correct?",["Addresses are 128 bits and there's no broadcast","Addresses are 64 bits, written in hexadecimal","It requires NAT because addresses are scarce","Every router re-checks a header checksum"],0,"IPv6 uses 128-bit addresses and replaces broadcast with multicast and anycast. Its huge address space makes NAT unnecessary, and the header checksum was removed (the link and transport layers already check)."],
['h',"Stop-and-wait: 1,000-byte frames on a 1 Mbps link, with a round-trip time of 32 ms. What is the link utilisation?",["20%","25%","50%","80%"],0,"Transmission time = 8,000 bits ÷ 10^6 bps = 8 ms. The sender then waits a full RTT for the ACK, so each cycle is 8 + 32 = 40 ms → 8/40 = 20%. 25% (8/32) leaves the transmission time out of the cycle."],
['e',"A web server process crashes while handling a request. Which HTTP status code fits best?",["500 Internal Server Error","404 Not Found","403 Forbidden","301 Moved Permanently"],0,"5xx means the server failed. 4xx codes blame the client (wrong URL, no permission), and 3xx is a redirect."],
['m',"An office of 200 laptops with private addresses shares one public IP to reach the Internet. What makes this work?",["NAT with port translation (PAT)","ARP replies from the router","DHCP leasing each laptop a public IP","DNS mapping each laptop's name to it"],0,"PAT rewrites each outgoing connection's (private IP, port) to (public IP, unique port) and reverses it for replies. DHCP here hands out *private* addresses; ARP and DNS don't translate addresses."],
['m',"What is the core idea of Software-Defined Networking (SDN)?",["A central controller runs the control plane","Every switch runs its own routing protocol","Packets are routed by MAC addresses only","Hardware firewalls replace all the routers"],0,"SDN separates the control plane (decisions, made centrally in software) from the data plane (switches that simply forward according to installed rules). Traditional networks put both planes in every device."],
['h',"A switch connects 5 PCs, and one of its ports goes to a router that connects to the Internet. How many broadcast domains and collision domains does the switch's LAN have?",["1 broadcast domain, 6 collision domains","6 broadcast domains, 1 collision domain","1 broadcast domain, 1 collision domain","6 broadcast domains, 6 collision domains"],0,"Every switch port is its own collision domain: 5 PCs + 1 router link = 6. A switch forwards broadcasts to all ports, so the whole LAN is one broadcast domain. The router stops broadcasts at its interface."]
]});
