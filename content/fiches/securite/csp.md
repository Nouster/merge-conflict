---
mot: CSP
titre: Content Security Policy
niveau: 2
voir_aussi: [XSS, ECHAPPER, ALLOWLIST]
docs:
  - titre: MDN – Content Security Policy (CSP)
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/CSP
defis:
  - affirmation: "Avec une CSP, plus besoin d'échapper les données affichées."
    reponse: faux
    explication: "Elle limite les dégâts d'une injection, elle ne la corrige pas."
    phrase: "La voir comme une parade suffisante : elle limite les dégâts d'une injection, elle ne la corrige pas."
  - affirmation: "Une CSP stricte interdit les scripts écrits directement dans les attributs, comme onclick."
    reponse: vrai
    explication: "Sauf si on ajoute 'unsafe-inline', ce qui l'affaiblit."
    phrase: "Sans `'unsafe-inline'`, pas de script dans les attributs."
---

## Définition

La **CSP** (Content Security Policy) est un en-tête qui dit au navigateur **d'où les scripts, styles et images ont le droit de venir**. Un script injecté qui ne respecte pas la règle est bloqué : c'est une **seconde ligne de défense** contre le XSS.

## Analogie

Le règlement d'une salle de concert : seuls les musiciens sur la liste montent sur scène, même si quelqu'un a réussi à entrer.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'
```

## Pièges courants

- La voir comme une parade suffisante : elle limite les dégâts d'une injection, elle ne la corrige pas.
- Ajouter `'unsafe-inline'` pour faire marcher un vieux script : la politique ne protège presque plus.

## À retenir

- Le navigateur bloque ce qui n'est pas autorisé.
- Sans `'unsafe-inline'`, pas de script dans les attributs.
- Une seconde ligne de défense, après l'échappement.
