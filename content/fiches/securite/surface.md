---
mot: SURFACE
titre: Surface d'attaque
niveau: 3
voir_aussi: [DURCISSEMENT, PERIMETRE, VECTEUR]
docs:
  - titre: OWASP – Attack Surface Analysis Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html
defis:
  - affirmation: "Ajouter une fonction ne change pas la surface d'attaque."
    reponse: faux
    explication: "Chaque point d'entrée l'agrandit."
    phrase: "Chaque point d'entrée agrandit la surface d'attaque."
  - affirmation: "Supprimer une fonction inutilisée réduit la surface d'attaque."
    reponse: vrai
    explication: "Gratuitement."
    phrase: "Supprimer une fonction inutilisée la réduit."
---

## Définition

La **surface d'attaque** est l'ensemble des **points d'entrée** d'un système : adresses d'API, formulaires, ports ouverts, fichiers envoyés, comptes, dépendances. Plus elle est grande, plus il y a d'endroits à défendre. On la réduit en **retirant** ce qui ne sert pas.

## Analogie

Le nombre de portes et de fenêtres d'une maison : chacune doit être fermée.

## En pratique

```bash
# Lister les ports en écoute : chacun fait partie de la surface d'attaque
sudo ss -tulpn
```

## Pièges courants

- Laisser en ligne une ancienne version de l'API « pour compatibilité » sans suivi.
- Oublier les dépendances et les comptes de service dans l'inventaire.

## À retenir

- Chaque point d'entrée agrandit la surface d'attaque.
- Supprimer une fonction inutilisée la réduit.
