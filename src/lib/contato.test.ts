import { strictEqual } from "node:assert";
import { test } from "node:test";
import { GOOGLE_PERFIL, GOOGLE_PERFIL_UNIDADE_2, INSTAGRAM_URL } from "./contato";

test("o destino da galeria é o Instagram informado pelo salão", () => {
  strictEqual(INSTAGRAM_URL, "https://www.instagram.com/espaco.marlu.damha?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==");
});

test("a Unidade 1 usa o perfil do Google informado", () => {
  strictEqual(GOOGLE_PERFIL, "https://share.google/OT86sQentNrDlq2v8");
});

test("a Unidade 2 usa o perfil do Google informado", () => {
  strictEqual(GOOGLE_PERFIL_UNIDADE_2, "https://share.google/xUJDHwG4d1jYmZ2a0");
});