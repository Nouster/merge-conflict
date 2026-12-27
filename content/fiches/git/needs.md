---
mot: "NEEDS"
titre: "Clé needs"
niveau: 3
voir_aussi: [USES, MATRIX]
docs:
  - titre: "Documentation GitHub – Clé needs"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "Les jobs s'exécutent dans l'ordre du fichier."
    reponse: faux
    explication: "Ils partent en parallèle."
    phrase: "Créer des chaînes inutiles qui ralentissent."
  - affirmation: "GitLab a la même clé."
    reponse: vrai
    explication: "Le job attend ceux cités."
    phrase: "Le job attend ceux cités."
---

## Définition

La clé **`needs`** fixe les **dépendances entre jobs**.

## Analogie

Attendre que le béton sèche avant les murs.

## En pratique

```bash
cat .github/workflows/deploy.yml
```

## Pièges courants

- Créer des chaînes inutiles qui ralentissent.
- Oublier qu'un job sauté entraîne les suivants.

## À retenir

- Le job attend ceux cités.
- Leurs sorties sont lisibles.
