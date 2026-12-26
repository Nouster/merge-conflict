---
mot: "REF"
titre: "Référence Git"
niveau: 1
voir_aussi: ["HEAD", "TAG", "BRANCH"]
docs:
  - titre: "Documentation Git – Référence Git"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Une ref contient tout l'historique."
    reponse: faux
    explication: "Elle ne contient qu'un identifiant."
    phrase: "Confondre ref et commit : la ref pointe, le commit contient."
  - affirmation: "`git rev-parse` résout une ref."
    reponse: vrai
    explication: "Une ref pointe vers un commit."
    phrase: "Une ref pointe vers un commit."
---

## Définition

Une **ref** est un **nom lisible** qui désigne un commit : branche, tag ou `HEAD`.

## Analogie

Un marque-page avec un titre.

## En pratique

```bash
git show-ref
cat .git/HEAD
```

## Pièges courants

- Confondre ref et commit : la ref pointe, le commit contient.
- Modifier les fichiers de `.git/refs` à la main.

## À retenir

- Une ref pointe vers un commit.
- Branches et tags sont des refs.
