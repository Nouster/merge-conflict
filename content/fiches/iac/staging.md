---
mot: STAGING
titre: Préproduction
niveau: 3
voir_aussi: [DUPLIQUER, WORKSPACE, DOSSIER]
docs:
  - titre: Google SRE – Release engineering
    url: https://sre.google/sre-book/release-engineering/
defis:
  - affirmation: "Un staging plus petit et configuré à part suffit pour valider."
    reponse: faux
    explication: "Plus il diffère, moins il prouve."
    phrase: "Faire des réglages à la main en staging : la production réagit autrement."
  - affirmation: "Le staging se crée avec le même code que la production."
    reponse: vrai
    explication: "Seules les variables changent."
    phrase: "Plus il diffère, moins ses tests valent."
---

## Définition

Le **staging** (préproduction) est un environnement qui **imite la production** pour tester un changement avant de le livrer. Avec l'IaC, on le crée avec le **même code**, en ne changeant que quelques variables (taille, noms).

## Analogie

Une répétition générale dans la vraie salle, avec les vrais décors.

## En pratique

```bash
terraform -chdir=envs/staging apply
# Après les tests : même code, autre environnement
terraform -chdir=envs/prod apply
```

## Pièges courants

- Faire des réglages à la main en staging : la production réagit autrement.
- Partager une base de données avec la production « pour gagner du temps ».

## À retenir

- Le staging imite la production avec le même code.
- Plus il diffère, moins ses tests valent.
