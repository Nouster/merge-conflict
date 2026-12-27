---
mot: CNAME
titre: CNAME
niveau: 1
voir_aussi: [RECORD, ZONE]
docs:
  - titre: "MDN – Glossaire : DNS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
defis:
  - affirmation: "Un CNAME fait d'un nom un alias d'un autre nom."
    reponse: vrai
    explication: "Le CNAME pointe vers un autre nom, qui sera résolu ensuite."
    phrase: "Un CNAME fait d'un nom un alias d'un autre nom."
  - affirmation: "Un CNAME donne directement une adresse IP."
    reponse: faux
    explication: "Un CNAME ne porte qu'un nom cible, il n'indique pas d'IP."
    phrase: "Croire qu'un CNAME ne coûte rien : chaque alias ajoute une étape de résolution."
---

## Définition

Un **CNAME** (Canonical Name) est un enregistrement DNS qui fait d'un nom un **alias** d'un autre nom : `www.exemple.fr` pointe vers `exemple.fr`. Le DNS résout ensuite le nom cible en IP.

## Analogie

Un surnom : on appelle « Bob », et c'est Robert qui répond.

## En pratique

```text
www.exemple.fr.   IN  CNAME  exemple.fr.
exemple.fr.       IN  A      203.0.113.10
```

## Pièges courants

- Ajouter un CNAME sur un nom qui a déjà d'autres enregistrements : le DNS refuse ce mélange.
- Croire qu'un CNAME ne coûte rien : chaque alias ajoute une étape de résolution.

## À retenir

- Un CNAME fait d'un nom un alias d'un autre nom.
- Le nom cible est ensuite résolu en adresse IP.
