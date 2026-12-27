import { readFileSync } from "node:fs";

const base = (process.argv[2] || "").replace(/\/$/, "") + "/";
if (base === "/") throw new Error("Pass the published site URL");
const source = readFileSync("app/data/products.ts", "utf8");
const products = [...source.matchAll(/\{ id: "([^"]+)", name: "([^"]+)"/g)];
if (!products.length) throw new Error("No products found");

async function check() {
  const homeResponse = await fetch(base);
  if (!homeResponse.ok) throw new Error("Home returned " + homeResponse.status);
  const home = await homeResponse.text();
  if (!home.includes("The collection")) throw new Error("Catalog heading missing");
  const assets = [...home.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((path) => /\.css$|\.webp$|hero-coast\.svg$/.test(path));
  if (!assets.some((path) => path.endsWith(".css")) || !assets.some((path) => path.endsWith(".webp"))) {
    throw new Error("Styles or product photos missing");
  }
  for (const asset of new Set(assets)) {
    const response = await fetch(new URL(asset, base));
    if (!response.ok) throw new Error(asset + " returned " + response.status);
  }
  for (const [, id, name] of products) {
    const url = new URL("products/" + id + "/", base);
    const response = await fetch(url);
    if (!response.ok || !(await response.text()).includes("<title>" + name + " | ShipYard</title>")) {
      throw new Error("Product page failed: " + url);
    }
  }
  const missing = await fetch(new URL("products/does-not-exist/", base));
  if (missing.status !== 404) throw new Error("Missing product returned " + missing.status);
}

for (let attempt = 1; ; attempt++) {
  try {
    await check();
    console.log("Verified catalog, assets, " + products.length + " product pages and 404 at " + base);
    break;
  } catch (error) {
    if (attempt >= 30) throw error;
    console.log("Waiting for Pages: " + error.message);
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
}
