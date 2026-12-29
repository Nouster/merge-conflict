---
mot: PARSE
titre: "Parse (analyser une chaîne)"
niveau: 3
voir_aussi: [REGEX, CSV]
docs:
  - titre: "Python – ast"
    url: https://docs.python.org/3/library/ast.html
defis:
  - affirmation: "Analyser transforme du texte en une structure exploitable."
    reponse: vrai
    explication: "On passe de caractères à un objet."
    phrase: "Parser, c'est **lire un texte selon une grammaire pour en tirer une structure** : arbre, objet ou arguments."
  - affirmation: "Un JSON qui se parse sans erreur respecte forcément le schéma attendu."
    reponse: faux
    explication: "La syntaxe ne dit rien des champs."
    phrase: "Confondre syntaxe et schéma : un JSON bien formé peut manquer d'un champ ou changer de type, validez-le après lecture."
---

## Définition

Parser, c'est **lire un texte selon une grammaire pour en tirer une structure** : arbre, objet ou arguments. Un agent doit le faire pour transformer la réponse d'un modèle en appel d'outil.

## Analogie

Découper une phrase en sujet, verbe et complément avant de la comprendre.

## En pratique

```python
import ast
import json

arbre = ast.parse("total = prix * 3")
print(ast.dump(arbre.body[0].value))  # analysé, jamais exécuté

reponse = '{"outil": "recherche", "k": "cinq"}'
appel = json.loads(reponse)  # syntaxe valide...
print(isinstance(appel["k"], int))  # ...mais mauvais type
```

## Pièges courants

- Confondre syntaxe et schéma : un JSON bien formé peut manquer d'un champ ou changer de type, validez-le après lecture.
- Utiliser `eval` pour lire une réponse : du code arbitraire s'exécute, utilisez `json.loads` ou `ast.literal_eval`.

## À retenir

- Texte en entrée, structure en sortie.
- Toujours prévoir l'échec.
