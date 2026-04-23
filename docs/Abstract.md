# BitLog: Blockchain-Based Pharmaceutical Authenticity Tracker
## Abstract

### Overview
Counterfeit medicines pose a significant threat to global public health, leading to treatment failures and unnecessary deaths. **BitLog** is a transparent and secure supply chain tracking platform that uses blockchain technology to ensure the authenticity and integrity of pharmaceutical products from the manufacturing plant to the final patient.

### Problem Statement
The pharmaceutical supply chain is complex, involving multiple manufacturers, distributors, and retailers. This complexity creates gaps where counterfeit or substandard drugs can enter the system. Furthermore, many life-saving medicines require strict temperature-controlled storage, and traditional tracking systems often fail to provide a complete and tamper-proof record of storage conditions during transit.

### The Solution
BitLog provides a decentralized "Chain of Custody" for every batch of medicine. By anchoring every transfer and quality check to a secure ledger (simulated via our FastAPI backend), the platform creates an immutable record of the medicine's journey. Patients and pharmacists can scan a Batch ID to instantly verify the origin, manufacturing date, and storage integrity of the product. The system uses cryptographic signatures to ensure that only authorized entities can update the ledger, making it impossible for counterfeiters to inject fake data into the system.

### Key Features
1. **Immutable Batch Tracking**: Every step of the journey is anchored to a secure ledger.
2. **Instant Origin Verification**: Patients can verify medicine authenticity via a simple scan.
3. **Quality Integrity Monitoring**: Tracks storage conditions like temperature and humidity (simulated).
4. **Professional Supply-Chain UI**: A clean, high-security dashboard for pharmacists and distributors.

### Target Audience
- Pharmaceutical Manufacturers & Distributors
- Global Health Organizations (WHO/UNICEF)
- Supply Chain & Cybersecurity Students (Major Project)
