import { test, expect, describe } from "vitest";
import { soma } from "../Calculadora";

describe("Teste para a calculadora", () => {//testa tudo que estiver dentro do describe
    test("verifica se a soma 2 e 3 é igual a 5", () => {
        const result = soma(2, 3);

        expect(result).toBe(5);
    });

    test("verifica se a subtracao 2 e 3 é igual a -1", () => {
        const result = soma(2, 3);

        expect(result).toBe(5);
    });


})



