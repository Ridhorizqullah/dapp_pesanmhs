if (typeof window.ethereum !== "undefined") {
    console.log("MetaMask Terdeteksi");
    } else {
    alert("MetaMask belum terpasang!");
    }
    // Inisialisasi Web3
    const web3 = new Web3(window.ethereum);
    let contract;
    let contractABI = [];
    
    11
    
    let contractAddress = "";
    // === Load ABI & Address dari file JSON ===
    async function loadContractJSON() {
    try {
    const res = await fetch("./build/contracts/MessageBoard.json"); 
    const artifact = await res.json();
    // Ambil ABI
    contractABI = artifact.abi;
    // ambil network ID MetaMask
    const networkId = await web3.eth.net.getId();
    // pastikan JSON punya data network tersebut
    if (!artifact.networks[networkId]) {
    alert(`Kontrak tidak ditemukan di network ID ${networkId}`);
    return;
    }
    // Ambil address sesuai network
    contractAddress = artifact.networks[networkId].address;
    // Buat instance contract
    contract = new web3.eth.Contract(contractABI, contractAddress);
    console.log("Contract Loaded:", contractAddress);
    // Setelah kontrak siap → load pesan awal
    loadMessage();
    } catch (err) {
    console.error("Gagal memuat JSON kontrak:", err);
    }
    }
    // Panggil fungsi untuk load JSON
    loadContractJSON();
    // === Ambil akun MetaMask ===
    async function loadAccount() {
    const accounts = await ethereum.request({ method: "eth_requestAccounts"
    });
    return accounts[0];
    }
    // === Tampilkan pesan ===
    async function loadMessage() {
    try {
    const data = await contract.methods.getMessage().call();
    document.getElementById("pesan").innerText = data;
    } catch (err) {
    console.error("Gagal load message:", err);
    }
    }
    // === Kirim pesan ===
    async function kirimPesan() {
    try {
    
    12
    const akun = await loadAccount();
    const isi = document.getElementById("inputPesan").value;
    await contract.methods.setMessage(isi).send({ from: akun });
    loadMessage(); // refresh tampilan
    } catch (err) {
    console.error("Error mengirim pesan:", err);
    }
    }