---
mot: MISSING
titre: "Missing (élément manquant)"
niveau: 1
voir_aussi: [FOUND, ERROR, FAILURE]
docs:
  - titre: "pytest – How to invoke pytest"
    url: https://docs.pytest.org/en/stable/how-to/usage.html
defis:
  - affirmation: "Un message `missing` nomme souvent ce qu'il faut fournir."
    reponse: vrai
    explication: "Python cite l'argument absent."
    phrase: "Le message nomme souvent l'élément à fournir."
  - affirmation: "Le nom de l'élément absent est toujours au début du message."
    reponse: faux
    explication: "Il est souvent à la fin."
    phrase: "Lire seulement le début du message : le nom de l'élément absent est à la fin."
---

## Définition

**Missing** signifie « manquant » : un message l'emploie quand **un élément attendu est absent** (argument, fichier, dépendance). Il indique quoi fournir pour que le code ou le test démarre.

## Analogie

Un puzzle avec une pièce en moins : on voit tout de suite où est le trou.

## En pratique

```text
def bonjour(nom):
    return "Bonjour " + nom

def test_bonjour():
    bonjour()

# TypeError: bonjour() missing 1 required positional argument: 'nom'
```

## Pièges courants

- Lire seulement le début du message : le nom de l'élément absent est à la fin.
- Relancer le test sans avoir ajouté ce qui manque.

## À retenir

- `missing` = quelque chose d'attendu est absent.
- Le message nomme souvent l'élément à fournir.
