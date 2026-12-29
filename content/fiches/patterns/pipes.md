---
mot: PIPES
titre: Pipes and Filters
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Pipes and Filters
  url: https://learn.microsoft.com/en-us/azure/architecture/patterns/pipes-and-filters
defis:
- affirmation: Des filtres qui partagent le même format peuvent être combinés librement.
  reponse: vrai
  explication: Des filtres indépendants, reliés par des canaux.
  phrase: Des filtres indépendants, reliés par des canaux.
- affirmation: Un filtre doit connaître le code interne du filtre précédent.
  reponse: faux
  explication: Ne partager que le format des données échangées.
  phrase: 'Faire dépendre un filtre d''un autre : ne partager que le format des données échangées.'
---

## Définition

Ce patron **découpe un traitement en filtres indépendants reliés par des canaux**. Chaque étape peut être réutilisée, remplacée ou mise à l'échelle séparément.

## Analogie

Une chaîne de lavage auto, où chaque poste fait une tâche et passe la voiture au suivant.

## En pratique

```bash
printf 'ok
ERROR a
ERROR a
' |
  grep ERROR |   # un filtre
  sort |
  uniq -c
```

## Pièges courants

- Faire dépendre un filtre d'un autre : ne partager que le format des données échangées.
- Tout faire dans un gros filtre : donner une seule tâche à chaque étape.

## À retenir

- Des filtres indépendants, reliés par des canaux.
- On peut réordonner ou remplacer une étape compatible.
