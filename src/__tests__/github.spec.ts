import { test, expect, describe } from "vitest";
import { getGithubUser } from "../services/github";

describe("testes de conexao com o github", () => {
    test("deve retornas os dados do usuario do github", async() => {
        const username = "Victor-Picciutti";
        const userData = await getGithubUser(username);

        expect(userData).toHaveProperty("name")
        expect(userData).toHaveProperty("login")
        expect(userData).toHaveProperty("avatar_url")
        expect(userData).toHaveProperty("followers")
        expect(userData).toHaveProperty("public_repos")
    })
})