---
mot: PARENT
titre: Parent
niveau: 1
voir_aussi: [COMMIT, HASH, GRAPHE, BRANCHE]
docs:
  - titre: Pro Git – Les objets Git
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Les-objets-de-Git
defis:
  - affirmation: "Chaque commit a exactement deux parents."
    reponse: faux
    explication: "La plupart n'en ont qu'un ; une fusion en a deux ; le premier n'en a aucun."
    phrase: "Croire qu'un commit contient son parent : il ne garde que son empreinte."
  - affirmation: "Un commit connaît son parent par son hash."
    reponse: vrai
    explication: "C'est ce qui forme la chaîne de l'historique."
    phrase: "Le premier commit n'en a pas."
---

## Définition

Le **parent** d'un commit est le **commit qui le précède** : chaque commit en garde l'**empreinte**. Un commit de fusion en a **deux** ; le tout premier n'en a **aucun**.

## Analogie

Un maillon de chaîne : il tient le précédent.

## En pratique

```bash
git show --no-patch HEAD~1      # le parent du dernier commit
git log --pretty=%P -1          # affiche le hash du parent
```

## Pièges courants

- Croire qu'un commit contient son parent : il ne garde que son empreinte.
- Modifier un commit ancien : tous ses descendants sont recalculés.

## À retenir

- Un seul parent, deux pour une fusion.
- Le premier commit n'en a pas.
