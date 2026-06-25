import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

public class Server {

    public static void main(String[] args) throws IOException {
        int port = 8080;
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        
        System.out.println("Starting Java Backend Server on port " + port + "...");
        
        // Setup API context
        server.createContext("/api/auth/firebase-login", new LoginHandler());
        
        server.setExecutor(null); // creates a default executor
        server.start();
        
        System.out.println("Server successfully started! Listening on http://localhost:" + port);
    }

    static class LoginHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            // 1. Handle CORS Preflight (OPTIONS request)
            if (exchange.getRequestMethod().equalsIgnoreCase("OPTIONS")) {
                exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "http://localhost:5173");
                exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "POST, OPTIONS");
                exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type, Authorization");
                exchange.sendResponseHeaders(204, -1);
                return;
            }

            // Allow CORS for the actual POST request
            exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "http://localhost:5173");
            exchange.getResponseHeaders().add("Content-Type", "application/json");

            if ("POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                try {
                    // Read request body
                    InputStream is = exchange.getRequestBody();
                    String body = new String(is.readAllBytes(), StandardCharsets.UTF_8);
                    
                    System.out.println("Received Login Request Payload: " + body);

                    // Extremely basic JSON parsing for zero-dependency setup
                    // In a production app, use Jackson or GSON.
                    String uid = extractJsonField(body, "uid");
                    String email = extractJsonField(body, "email");
                    String name = extractJsonField(body, "name");
                    String picture = extractJsonField(body, "picture");

                    if (uid == null || email == null) {
                        sendResponse(exchange, 400, "{\"message\": \"Invalid payload: Missing uid or email\"}");
                        return;
                    }

                    // Issue a mock session JWT since this is a zero-dependency setup
                    // In a production app, verify Firebase ID token and issue signed JWT.
                    String mockJwtToken = "java.zero.dependency.mock.jwt." + UUID.randomUUID().toString();

                    String jsonResponse = String.format(
                        "{\"message\": \"Login successful\", \"token\": \"%s\", \"user\": {\"uid\": \"%s\", \"email\": \"%s\", \"name\": \"%s\", \"picture\": \"%s\"}}",
                        mockJwtToken, uid, email, name, picture
                    );

                    sendResponse(exchange, 200, jsonResponse);
                } catch (Exception e) {
                    e.printStackTrace();
                    sendResponse(exchange, 500, "{\"message\": \"Internal Server Error\"}");
                }
            } else {
                sendResponse(exchange, 405, "{\"message\": \"Method Not Allowed\"}");
            }
        }
        
        private void sendResponse(HttpExchange exchange, int statusCode, String response) throws IOException {
            byte[] bytes = response.getBytes(StandardCharsets.UTF_8);
            exchange.sendResponseHeaders(statusCode, bytes.length);
            OutputStream os = exchange.getResponseBody();
            os.write(bytes);
            os.close();
        }

        private String extractJsonField(String json, String field) {
            // Extremely basic extraction logic for zero-dependency
            String pattern = "\"" + field + "\":";
            int index = json.indexOf(pattern);
            if (index == -1) return null;
            int start = index + pattern.length();
            
            // find first quote
            start = json.indexOf("\"", start) + 1;
            int end = json.indexOf("\"", start);
            if (start == 0 || end == -1) return null;
            return json.substring(start, end);
        }
    }
}
