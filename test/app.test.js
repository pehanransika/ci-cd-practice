const request = require("supertest");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../app");

test("GET /tasks returns all tasks", async () => {
    const response = await request(app).get("/tasks");

    assert.equal(response.status, 200);
    assert.equal(response.body.length, 2);
});

test("POST /tasks creates a new task", async () => {
    const response = await request(app)
        .post("/tasks")
        .send({ title: "Prepare CI/CD assignment" });

    assert.equal(response.status, 201);
    assert.equal(response.body.title, "Prepare CI/CD assignment");
});

test("POST /tasks rejects an empty title", async () => {
    const response = await request(app)
        .post("/tasks")
        .send({ title: " " });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Task title is required");
});