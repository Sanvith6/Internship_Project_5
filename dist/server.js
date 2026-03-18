const http = require("http");

const port = process.env.PORT || 3000;

const server = http.createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "application/json" });
  response.end(
    JSON.stringify({
      service: "Task Manager API",
      status: "online",
      message: "Task Manager API is ready to accept requests.",
      path: request.url
    })
  );
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});