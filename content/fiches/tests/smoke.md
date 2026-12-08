---
mot: SMOKE
titre: Smoke test
niveau: 3
voir_aussi: [INTEGRATION, PYRAMIDE, CHARGE]
docs:
  - titre: Wikipédia – Smoke testing
    url: https://en.wikipedia.org/wiki/Smoke_testing_(software)
defis:
  - affirmation: "Un smoke test remplace une recette complète."
    reponse: faux
    explication: "Il dit seulement que rien ne prend feu."
    phrase: "Le prendre pour une recette complète : il dit seulement que rien ne prend feu."
  - affirmation: "Un smoke test doit durer quelques secondes."
    reponse: vrai
    explication: "Il vérifie les fonctions vitales."
    phrase: "Y mettre trop de cas : un smoke test doit durer quelques secondes."
---

## Définition

Un **smoke test** est une vérification **rapide** des fonctions vitales, juste après un déploiement ou un build : l'application démarre-t-elle, la page d'accueil répond-elle ? S'il échoue, inutile de lancer les tests longs.

## Analogie

Allumer une télé neuve avant de régler les chaînes : si l'écran reste noir, pas la peine d'aller plus loin.

## En pratique

```bash
# Smoke test après déploiement : échoue au premier code HTTP en erreur
curl --fail --silent https://exemple.fr/health
curl --fail --silent https://exemple.fr/ > /dev/null && echo "Le site répond"

```

## Pièges courants

- Y mettre trop de cas : un smoke test doit durer quelques secondes.
- Le prendre pour une recette complète : il dit seulement que rien ne prend feu.

## À retenir

- Vérification rapide des fonctions vitales.
- Il échoue : on arrête tout de suite.
