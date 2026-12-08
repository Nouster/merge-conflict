---
mot: PKCE
titre: PKCE
niveau: 3
voir_aussi: [OAUTH, NONCE]
docs:
  - titre: RFC 7636 – PKCE
    url: https://www.rfc-editor.org/rfc/rfc7636
defis:
  - affirmation: "PKCE ne sert qu'aux applications mobiles."
    reponse: faux
    explication: "Les recommandations actuelles l'imposent à tous les clients OAuth, applis web comprises."
    phrase: "Croire qu'il ne sert qu'aux applis mobiles : il est recommandé pour tous les clients, applis web comprises."
  - affirmation: "Avec PKCE, un code d'autorisation volé est inutilisable sans le secret de départ."
    reponse: vrai
    explication: "Seul le client qui a fait la demande connaît le code_verifier."
    phrase: "Un code volé est inutile sans le secret de départ."
---

## Définition

**PKCE** (Proof Key for Code Exchange, prononcé « pixie ») protège le code d'autorisation d'OAuth. Le client invente un secret (`code_verifier`), envoie son empreinte (`code_challenge`) au début, puis le secret lui-même pour échanger le code : un code intercepté ne sert à rien sans ce secret.

## Analogie

Déchirer un billet en deux au vestiaire : tu gardes une moitié, et seul celui qui rapporte l'autre moitié récupère le manteau.

## En pratique

```javascript
import { createHash, randomBytes } from "node:crypto";
const codeVerifier = randomBytes(32).toString("base64url"); // gardé par le client
const codeChallenge = createHash("sha256").update(codeVerifier).digest("base64url");
console.log(`&code_challenge=${codeChallenge}&code_challenge_method=S256`);
```

## Pièges courants

- Croire qu'il ne sert qu'aux applis mobiles : il est recommandé pour tous les clients, applis web comprises.
- Utiliser la méthode `plain` : on envoie le secret en clair dès le début ; il faut `S256`.

## À retenir

- Un code volé est inutile sans le secret de départ.
- Toujours avec `S256`.
