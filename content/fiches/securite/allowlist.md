---
mot: ALLOWLIST
titre: Liste d'autorisation
niveau: 2
voir_aussi: [SSRF, TRAVERSAL, CSP]
docs:
  - titre: OWASP – Input Validation Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
defis:
  - affirmation: "Lister les extensions dangereuses est plus sûr que lister celles qu'on accepte."
    reponse: faux
    explication: "On oublie toujours un cas : .phtml, .svg, .jar…"
    phrase: "Lister ce qui est interdit : on oublie toujours un cas (`.phtml`, `.svg`, `.jar`…)."
  - affirmation: "Avec une liste d'autorisation, ce qui n'est pas prévu est refusé."
    reponse: vrai
    explication: "Un oubli bloque une valeur légitime au lieu de laisser passer une attaque."
    phrase: "Ce qui n'est pas prévu est refusé."
---

## Définition

Une **liste d'autorisation** (allowlist) dit **ce qui est permis**, et refuse tout le reste. C'est l'inverse d'une liste de blocage (blocklist), qui interdit des cas connus et laisse passer tout ce qu'on n'a pas prévu.

## Analogie

La liste des invités d'un mariage : on n'essaie pas de lister tous les gens à ne pas laisser entrer.

## En pratique

```javascript
const formatsAutorises = new Set(["png", "jpg", "gif"]);
const accepte = (nom) => formatsAutorises.has(nom.split(".").pop().toLowerCase());
console.log(accepte("photo.PNG"), accepte("script.php")); // true false
```

## Pièges courants

- Lister ce qui est interdit : on oublie toujours un cas (`.phtml`, `.svg`, `.jar`…).
- Valider avec une expression régulière sans ancre : `/\.png/` accepte aussi `photo.png.php`.

## À retenir

- Ce qui n'est pas prévu est refusé.
- Plus sûr qu'une liste de blocage.
