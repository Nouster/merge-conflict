---
mot: INDEX
titre: Index
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Index
  url: https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified
defis:
- affirmation: git commit enregistre ce qui se trouve dans l'index.
  reponse: vrai
  explication: Le commit est la photo de l'index.
  phrase: Le commit est la photo de l'index
- affirmation: Après git add, les modifications suivantes du fichier entrent toutes seules dans l'index.
  reponse: faux
  explication: L'index garde le contenu au moment de l'ajout.
  phrase: 'Croire que git add suit les modifications suivantes : l''index garde le contenu au moment de l''ajout.'
---

## Définition

L'index est la **zone de préparation du prochain commit**. Il permet de choisir exactement quels changements enregistrer.

## Analogie

Le carton qu'on remplit avant de le fermer et de l'expédier.

## En pratique

```bash
echo "a" > a.txt
git add a.txt      # copie l'état actuel dans l'index
echo "b" >> a.txt
git diff --cached  # ce qui partira
git diff           # ce qui reste hors index
```

## Pièges courants

- Croire que git add suit les modifications suivantes : l'index garde le contenu au moment de l'ajout.
- Penser que git commit prend tout le disque : il n'enregistre que le contenu de l'index.

## À retenir

- Le commit est la photo de l'index
- Refaire git add après une nouvelle modification
