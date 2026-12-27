---
mot: KEY
titre: KEY
niveau: 1
voir_aussi: [VALUE, NAME]
docs:
  - titre: "MDN – Glossaire : Key"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Key
defis:
  - affirmation: "En JSON, une clé est toujours une chaîne entre guillemets doubles."
    reponse: vrai
    explication: "En JSON, une clé doit être une chaîne entre guillemets doubles, pas simples."
    phrase: "En JSON, une clé est toujours une chaîne entre guillemets doubles."
  - affirmation: "Deux clés identiques dans un objet JSON n'ont aucune conséquence."
    reponse: faux
    explication: "JSON.parse garde la dernière valeur, la première est perdue."
    phrase: "Croire que deux clés identiques sont sans conséquence : JSON.parse ne garde que la dernière."
---

## Définition

Une **clé** (key) est l'identifiant qui permet de retrouver une valeur dans une structure : `"nom"` dans un objet JSON, ou le nom d'un paramètre dans une URL.

## Analogie

Le numéro d'une case au vestiaire : c'est lui qui te ramène ton manteau.

## En pratique

```json
{
  "langue": "fr",
  "theme": "sombre"
}
```

## Pièges courants

- Écrire une clé sans guillemets en JSON : le fichier devient invalide.
- Croire que deux clés identiques sont sans conséquence : JSON.parse ne garde que la dernière.

## À retenir

- En JSON, une clé est toujours une chaîne entre guillemets doubles.
- La clé identifie, la valeur porte la donnée.
