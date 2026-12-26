---
mot: HMAC
titre: "HMAC"
niveau: 2
voir_aussi: [BEARER, JWT]
docs:
  - titre: "MDN – Glossaire HMAC"
    url: https://developer.mozilla.org/en-US/docs/Glossary/HMAC
defis:
  - affirmation: "Un HMAC chiffre le message : son contenu n'est plus lisible sans la clé."
    reponse: faux
    explication: "Un HMAC garantit l'intégrité et l'authenticité, pas la confidentialité : le message reste lisible."
    phrase: "Un HMAC ne chiffre pas le message : son contenu reste lisible."
  - affirmation: "Comparer deux signatures avec equals peut fuiter des informations par le temps de calcul."
    reponse: vrai
    explication: "Une comparaison qui s'arrête au premier octet différent révèle des indices ; une comparaison à temps constant évite cela."
    phrase: "Comparer deux signatures avec equals peut fuiter le temps : préférer une comparaison à temps constant."
---

## Définition

Un **HMAC** combine un message et une clé secrète avec une fonction de hachage : seul celui qui connaît la clé peut produire la même empreinte.

## Analogie

Un sceau de cire dont seul le destinataire possède la bague.

## En pratique

```text
Mac mac = Mac.getInstance("HmacSHA256");
mac.init(new SecretKeySpec(cle, "HmacSHA256"));
byte[] signature = mac.doFinal(message);
```

## Pièges courants

- Un HMAC ne chiffre pas le message : son contenu reste lisible.
- Comparer deux signatures avec equals peut fuiter le temps : préférer une comparaison à temps constant.

## À retenir

- HMAC = empreinte signée par une clé secrète.
- Il prouve l'intégrité, pas la confidentialité.
