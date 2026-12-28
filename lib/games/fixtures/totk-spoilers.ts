// Shared by source, catalog and browser checks. Keep the hidden identity out of plain text.
export const totkSpoilers = new RegExp(
  [
    /Min\u0065ru|Demon Dragon|Light Dragon|draconification/,
    /Where Am I\?|An Unfamiliar World|The Gerudo Assault|A Show of Fealty/,
    /Zelda and Sonia|Sonia Is Caught by Treachery|Birth of the Demon King/,
    /The Sages['’] Vow\b|A King['’]s Duty|A Master Sword in Time|Tears of the Dragon/,
  ]
    .map((pattern) => pattern.source)
    .join("|"),
  "i",
);
