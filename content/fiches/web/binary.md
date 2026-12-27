---
mot: BINARY
titre: "Données binaires"
niveau: 2
voir_aussi: [BOM, GZIP]
docs:
  - titre: "MDN – Envoi et réception de données binaires"
    url: https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest_API/Sending_and_receiving_binary_data
defis:
  - affirmation: "`arrayBuffer()` renvoie les octets bruts, sans décodage de caractères."
    reponse: vrai
    explication: "text() décode en UTF-8, ce qui altère les octets binaires."
    phrase: "`arrayBuffer()` renvoie les octets bruts, sans décodage de caractères."
  - affirmation: "Lire une image avec `text()` renvoie exactement ses octets d'origine."
    reponse: faux
    explication: "text() décode en UTF-8 et remplace les octets invalides."
    phrase: "Lire une image avec `text()` corrompt les octets : les séquences invalides deviennent des caractères de remplacement."
---

## Définition

Des données **binaires** sont des octets bruts, sans encodage de caractères : images, PDF ou archives. Il faut les lire en `ArrayBuffer` ou en `Blob`, pas en texte.

## Analogie

Un colis scellé : on peut le transporter sans l'ouvrir, mais le lire comme une lettre le détruirait.

## En pratique

```javascript
async function lire() {
  const reponse = await fetch('/logo.png');
  const octets = new Uint8Array(await reponse.arrayBuffer());
  console.log(octets[0]);
}
```

## Pièges courants

- Lire une image avec `text()` corrompt les octets : les séquences invalides deviennent des caractères de remplacement.
- Un fichier binaire ne se compare pas caractère par caractère : seuls les octets comptent.

## À retenir

- Une image, un PDF ou une archive zip sont des données binaires.
- `arrayBuffer()` renvoie les octets bruts, sans décodage de caractères.
