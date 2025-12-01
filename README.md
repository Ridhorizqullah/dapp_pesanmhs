Aplikasi terdesentralisasi (DApp) berbasis blockchain Ethereum yang memungkinkan mahasiswa mengirim pesan publik ke papan pesan di jaringan blockchain. Dibangun menggunakan **React.js**, **Web3.js**, **Truffle**, dan smart contract **Solidity**.

## 📌 Fitur Utama

- Kirim pesan ke papan pesan terdesentralisasi
- Tampilkan daftar pesan dari blockchain
- Terhubung ke wallet MetaMask
- Deploy di jaringan lokal (Ganache) atau testnet (Sepolia)

## 📁 Struktur Proyek

```
dapp_pesanmhs/
├── contracts/              # Smart contract Solidity (MessageBoard.sol)
├── migrations/             # Script deploy Truffle
├── src/                    # Frontend React
│   ├── components/         # Komponen UI
│   ├── App.js              # Integrasi Web3 + kontrak
│   └── index.js
├── truffle-config.js       # Konfigurasi jaringan
├── package.json
└── README.md
```

## ⚙️ Prasyarat

- [Node.js](https://nodejs.org/) v18.x
- [Truffle](https://trufflesuite.com/): `npm install -g truffle`
- [Ganache](https://trufflesuite.com/ganache/) (untuk development lokal)
- [MetaMask](https://metamask.io/) (browser extension)
- Wallet dengan ETH (testnet atau Ganache)

## 🚀 Cara Menjalankan

### 1. Instal dependensi
```bash
npm install
```

### 2. Jalankan Ganache
Pastikan Ganache berjalan di port `7545`.

### 3. Deploy smart contract
```bash
truffle migrate --network development
```

## 📜 Smart Contract

- **`MessageBoard.sol`**: Kontrak sederhana yang menyimpan pesan (author, content, timestamp).
- Menggunakan `msg.sender` untuk identifikasi pengirim.
- Data disimpan secara permanen di blockchain.

## 🌐 Jaringan yang Didukung

| Jaringan      | Nama di `truffle-config.js` |
|---------------|-----------------------------|
| Ganache (lokal) | `development`             |


## 📚 Teknologi yang Digunakan

- **Frontend**: React.js, Web3.js, Tailwind CSS (opsional)
- **Blockchain**: Solidity, OpenZeppelin (jika digunakan), Truffle, Ganache
- **Wallet**: MetaMask
- **Jaringan**: Ethereum (Ganache / Sepolia)

---

© 2025 — Praktikum Blockchain, Program Studi Teknologi Informasi  
Universitas Muhammadiyah Yogyakarta
```

