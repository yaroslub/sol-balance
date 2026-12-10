// Prints the SOL balance of a Solana address.
// Usage: node balance.mjs <address> [devnet|mainnet|testnet]
const [address, cluster = "devnet"] = process.argv.slice(2);
if (!address) {
  console.error("Usage: node balance.mjs <address> [devnet|mainnet|testnet]");
  process.exit(1);
}
const url = cluster === "mainnet" ? "https://api.mainnet-beta.solana.com" : `https://api.${cluster}.solana.com`;
const response = await fetch(url, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "getBalance", params: [address] }),
});
const { result, error } = await response.json();
if (error) {
  console.error(`RPC error: ${error.message}`);
  process.exit(1);
}
console.log(`${address} on ${cluster}: ${result.value / 1e9} SOL`);
