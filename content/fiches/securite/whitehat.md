---
mot: WHITEHAT
titre: "Hacker éthique"
niveau: 1
voir_aussi: [HACKER, BLACKHAT, PENTEST]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
defis:
  - affirmation: "Une bonne intention suffit pour tester n'importe quel site."
    reponse: faux
    explication: "L'autorisation est indispensable."
    phrase: "Le whitehat agit avec autorisation."
  - affirmation: "La divulgation responsable laisse le temps de corriger."
    reponse: vrai
    explication: "Les utilisateurs restent protégés."
    phrase: "Il signale la faille au responsable avant toute publication."
---

## Définition

Un **whitehat** est un hacker qui **cherche des failles avec autorisation** et les signale pour qu'elles soient corrigées.

## Analogie

Un contrôleur qui teste les serrures à la demande du propriétaire.

## En pratique

```bash
# Lire le contact de sécurité publié par un site
curl -s https://www.exemple.fr/.well-known/security.txt
```

## Pièges courants

- Tester sans autorisation en pensant bien faire.
- Publier la faille avant qu'elle soit corrigée.

## À retenir

- Le whitehat agit avec autorisation.
- Il signale la faille au responsable avant toute publication.
