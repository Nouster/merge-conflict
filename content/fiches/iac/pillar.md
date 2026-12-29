---
mot: PILLAR
titre: Pillar
niveau: 1
voir_aussi: []
docs:
- titre: docs.saltproject.io
  url: https://docs.saltproject.io/en/latest/topics/pillar/index.html
defis:
- affirmation: Données ciblées.
  reponse: vrai
  explication: Le pillar de SaltStack porte des données envoyées seulement aux machines ciblées..
  phrase: Données ciblées.
- affirmation: 'Bonne idée : le confondre avec les grains.'
  reponse: faux
  explication: Ceux-ci sont déclarés par la machine elle-même.
  phrase: 'Le confondre avec les grains : ceux-ci sont déclarés par la machine elle-même.'
---

## Définition

Le **pillar** de SaltStack porte des données envoyées seulement aux machines ciblées.

## Analogie

Une enveloppe nominative dans la boîte de chacun.

## En pratique

```yaml
# /srv/pillar/db.sls
db_password: secret  # visible des seules machines ciblées
```

## Pièges courants

- Le confondre avec les grains : ceux-ci sont déclarés par la machine elle-même.
- Cibler tout le monde avec un secret : chaque machine le reçoit.

## À retenir

- Données ciblées.
- Adapté aux secrets.
