import test from "node:test";
import assert from "node:assert/strict";
import { pranoKerkesen } from "../src/lib/pranimi.mjs";

// Rasti 1 - Pranimi i vlefshem

test("Pranimi konsumon nje vend", () => {

    const udhetimi = {
        id: "U7",
        shofer_id: "Dritoni",
        vende: 1
    };

    const kerkesa = {
        id: "K2",
        status: "ne_pritje"
    };

    const rezultati = pranoKerkesen(
        udhetimi, kerkesa, "Dritoni"
    );

    assert.equal(rezultati, 200);
    assert.equal(udhetimi.vende, 0);
    assert.equal(kerkesa.status, "e_pranuar");
});


// Rasti 2 - Vendi i fundit eshte zene

test("Nuk pranohet kerkesa kur nuk ka vende", () => {

    const udhetimi = {
        id: "U7",
        shofer_id: "Dritoni",
        vende: 1
    };

    const k1 = {
        id: "K1",
        status: "ne_pritje"
    };

    const k2 = {
        id: "K2",
        status: "ne_pritje"
    };

    assert.equal(
        pranoKerkesen(udhetimi, k1, "Dritoni"), 200
    );

    const rezultati = pranoKerkesen(
        udhetimi, k2, "Dritoni"
    );

    assert.equal(rezultati, 409);
    assert.equal(udhetimi.vende, 0);
    assert.equal(k1.status, "e_pranuar");
    assert.equal(k2.status, "ne_pritje");
});


// Rasti 3 - Shoferi tjeter nuk ka leje

test("Shoferi tjeter nuk mund ta pranoje kerkesen", () => {

    const udhetimi = {
        id: "U7",
        shofer_id: "Dritoni",
        vende: 1
    };

    const udhetimiTjeter = {
        id: "U9",
        shofer_id: "Beni",
        vende: 1
    };

    const kerkesa = {
        id: "K2",
        status: "ne_pritje"
    };

    const rezultati = pranoKerkesen(
        udhetimi, kerkesa, udhetimiTjeter.shofer_id
    );

    assert.equal(rezultati, 403);
    assert.equal(udhetimi.vende, 1);
    assert.equal(kerkesa.status, "ne_pritje");
});