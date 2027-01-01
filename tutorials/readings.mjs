// Node.js 20+. These GETs use only saved examples. No project key or npm install.
const api = "https://api.textnib.com/examples";
const tasks = {
  web: ["scripture?language=en&book_id=PSA&chapter=23&verse=1", "scripture?language=en&book_id=JHN&chapter=3&verse=16"],
  id: ["scripture?language=id&book_id=JHN&chapter=3&verse=16", "scripture?language=id&book_id=JHN&chapter=1&verse=1"],
  random: ["quote?language=en&mode=random&count=2"],
  author: ["quote?language=en&author=Jane+Austen","quote?language=en&author=William+Shakespeare"],
};
const choice = process.argv[2] ?? "web";
if (!Object.hasOwn(tasks, choice)) {
  throw new Error("Choose web, id, random or author.");
}
async function read(query) {
  const response = await fetch(`${api}/${query}`, {
    credentials: "omit",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Saved example unavailable (HTTP ${response.status}).`);
  const { demo, data, credits } = await response.json();
  if (!demo || !Array.isArray(data) || !data.length || data.length !== credits?.length) {
    throw new Error("Expected saved examples with matching source credits.");
  }
  return data.map((row, i) => ({ ...row, credit: credits[i] }));
}
const results = await Promise.all(tasks[choice].map(read));
console.log(JSON.stringify(results.flat(), null, 2));
