---
mot: FUMEE
titre: Test de fumée
niveau: 1
voir_aussi: [DEPLOIEMENT, CHECKLIST, PRODUCTION]
docs:
  - titre: Martin Fowler – SmokeTest (Continuous Delivery)
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
defis:
  - affirmation: "Un test de fumée vérifie toutes les fonctions de l'appli."
    reponse: faux
    explication: "Il vérifie juste qu'elle démarre et répond."
    phrase: "Il vérifie juste que l'appli démarre et répond."
  - affirmation: "On le lance juste après chaque mise en ligne."
    reponse: vrai
    explication: "Pour arrêter vite si rien ne marche."
    phrase: "On le lance juste après chaque mise en ligne."
---

## Définition

Un **test de fumée** (smoke test) vérifie en deux minutes que l'appli **démarre et répond** : la page d'accueil s'affiche, la base répond. Il ne prouve pas que tout marche, seulement que rien n'est cassé en gros.

## Analogie

Allumer un appareil neuf pour voir s'il s'allume, avant de lire la notice.

## En pratique

```bash
curl -fsS https://boutique.example/health || echo "ÉCHEC : on revient en arrière"
```

## Pièges courants

- En faire un test complet et lent : il doit rester très rapide.
- L'oublier après une mise en ligne « simple ».

## À retenir

- Il vérifie juste que l'appli démarre et répond.
- On le lance juste après chaque mise en ligne.
