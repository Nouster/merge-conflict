---
mot: SYNTAXE
titre: Syntaxe JSON
niveau: 1
voir_aussi: [JSON, PARSER, VIRGULE]
docs:
  - titre: MDN – Travailler avec JSON
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/JSON
defis:
  - affirmation: "JSON accepte les commentaires, comme JavaScript."
    reponse: faux
    explication: "Il les refuse."
    phrase: "JSON n'accepte ni commentaires ni virgule finale."
  - affirmation: "Une seule erreur de syntaxe fait rejeter tout le document JSON."
    reponse: vrai
    explication: "Le parseur s'arrête net."
    phrase: "Une seule erreur de syntaxe fait rejeter tout le document."
---

## Définition

La **syntaxe** d'un format, ce sont ses règles d'écriture. Celle de JSON est **stricte** : clés entre guillemets doubles, pas de virgule finale, pas de commentaires. Une seule faute, et le parseur refuse **tout** le document.

## Analogie

L'orthographe d'un formulaire administratif : une case mal remplie, et le dossier est refusé.

## En pratique

```json
{
  "titre": "Dune",
  "pages": 412
}
```

## Pièges courants

- Laisser une virgule après le dernier élément d'un objet.
- Ajouter un commentaire `//` dans un fichier JSON.

## À retenir

- Une seule erreur de syntaxe fait rejeter tout le document.
- JSON n'accepte ni commentaires ni virgule finale.
