const request = require("supertest");
const app = require("../app");

describe("DevSecOps Node App API Tests", () => {
  test("GET / should return application status", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("success");
  });

  test("GET /health should return service health", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("UP");
  });

  test("GET /api/users should return users list", async () => {
    const response = await request(app).get("/api/users");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test("GET /api/users/1 should return user with ID 1", async () => {
    const response = await request(app).get("/api/users/1");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.id).toBe(1);
  });

  test("GET /api/users/999 should return user not found", async () => {
    const response = await request(app).get("/api/users/999");

    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
  });

  test("POST /api/users should create new user", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({
        name: "New User",
        email: "newuser@example.com"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.name).toBe("New User");
  });
});
