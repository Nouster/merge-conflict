---
mot: TRIAGE
titre: Triage
niveau: 2
voir_aussi: [ISSUE, DEFECT, LABEL]
docs:
  - titre: "GitHub Docs – Repository roles"
    url: https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization
defis:
  - affirmation: "Le triage décide quoi traiter avant la correction."
    reponse: vrai
    explication: "Il organise le travail."
    phrase: "On décide avant de corriger."
  - affirmation: "La gravité d'un bug et sa priorité sont toujours identiques."
    reponse: faux
    explication: "Un bug grave mais rare peut attendre."
    phrase: "Gravité et priorité sont deux choses distinctes."
---

## Définition

Le **triage** passe en revue les signalements pour **décider quoi traiter, quand et par qui**. On vérifie la reproduction, on écarte les doublons et on fixe la priorité.

## Analogie

L'accueil des urgences : la gravité décide de l'ordre, pas l'heure d'arrivée.

## En pratique

```bash
# signalements de type bug, encore sans responsable
gh issue list --label bug --search "no:assignee"
# fixer priorité et responsable
gh issue edit 42 --add-label "priority:high" --add-assignee "@me"
# écarter un doublon
gh issue close 43 --reason "not planned" --comment "Doublon de #42"
```

## Pièges courants

- Tout marquer urgent : la priorité ne veut plus rien dire.
- Laisser les signalements sans réponse jusqu'à la prochaine version.

## À retenir

- Gravité et priorité sont deux choses distinctes.
- On décide avant de corriger.
