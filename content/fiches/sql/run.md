---
mot: RUN
titre: RUN
niveau: 1
voir_aussi: [SCRIPT, EXECUTE, SHELL]
docs:
  - titre: Documentation SQLite – Interface en ligne de commande
    url: https://www.sqlite.org/cli.html
defis:
  - affirmation: "Lancer un script SQL sur une base sans transaction garantit qu'il est appliqué en entier ou pas du tout."
    reponse: faux
    explication: "Sans transaction, un script arrêté à mi-parcours laisse la base à moitié modifiée."
    phrase: "Oublier qu'un script interrompu peut laisser des modifications partielles, sauf s'il est dans une transaction."
  - affirmation: "Avant de lancer un script, il faut vérifier sur quelle base il va agir."
    reponse: vrai
    explication: "Le même script peut être lancé sur une base de test ou sur la production."
    phrase: "Vérifier la base cible."
---

## Définition

**Run** signifie **lancer** une commande ou un script. Un script SQL se lance dans un outil comme `sqlite3` ou `psql`, qui exécute les instructions une par une.

## Analogie

Lancer une recette : on suit les étapes dans l'ordre, et si on s'arrête à la troisième, le gâteau est à moitié prêt.

## En pratique

```text
sqlite3 boutique.db < schema.sql
psql -d boutique -f schema.sql
```

## Pièges courants

- Lancer un script sur la mauvaise base : vérifier le nom de la cible.
- Oublier qu'un script interrompu peut laisser des modifications partielles, sauf s'il est dans une transaction.

## À retenir

- Lancer = exécuter.
- Vérifier la base cible.
- Envelopper les scripts importants dans une transaction.
