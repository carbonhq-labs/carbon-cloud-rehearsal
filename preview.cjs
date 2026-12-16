const { createServer } = require("node:http");
const file = require.resolve("./label.cjs");
const server = createServer((req, res) => {
  delete require.cache[file];
  res.writeHead(200, { "Content-Type": "text/plain", "Cache-Control": "no-store" });
  res.end(require(file)(2) + "\n");
});
if (require.main === module) server.listen(3000, "127.0.0.1");
module.exports = server;
