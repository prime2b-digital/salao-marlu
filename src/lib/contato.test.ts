import { strictEqual } from "node:assert";
import { test } from "node:test";
import { INSTAGRAM_URL } from "./contato";

test("o destino da galeria é o Instagram informado pelo salão", () => {
  strictEqual(INSTAGRAM_URL, "https://www.instagram.com/espaco.marlu.damha?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==");
});