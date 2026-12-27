---
mot: "SUFFIX"
titre: "Suffixe"
niveau: 2
voir_aussi: [PREFIX, PATTERN]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/API/URL
defis:
  - reponse: vrai
    affirmation: "Un suffixe public ne peut pas être enregistré directement comme un site."
    explication: "La liste recense les suffixes publics sous lesquels des sites sont enregistrés."
    phrase: "Un suffixe public ne peut pas être enregistré directement comme un site."
  - reponse: faux
    affirmation: "Le suffixe d'un domaine est toujours son premier segment, comme www."
    explication: "Le suffixe est la fin du nom de domaine, pas son début."
    phrase: "Ne pas confondre suffixe public et nom de domaine : co.uk est un suffixe, example.co.uk est enregistrable."
---

## Définition

Un **suffixe** est la partie finale d'une chaîne, comme l'extension `.html` d'un fichier ou la terminaison `.co.uk` d'un nom de domaine. Dans la Public Suffix List, il sert à repérer le premier niveau qu'un particulier peut enregistrer.

## Analogie

C'est la fin d'une adresse postale : le pays, qu'on ne choisit pas soi-même.

## En pratique

```text
https://blog.example.co.uk/index.html
public suffix : co.uk
```

## Pièges courants

- Ne pas confondre suffixe public et nom de domaine : co.uk est un suffixe, example.co.uk est enregistrable.
- Un suffixe peut compter plusieurs segments : co.uk en compte deux.

## À retenir

- La Public Suffix List recense les suffixes publics, comme co.uk.
- Un suffixe public ne peut pas être enregistré directement comme un site.
