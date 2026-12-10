---
mot: TEMPLATE
titre: Modèle de PR
niveau: 2
voir_aussi: [REVIEWER, DRAFT, LABEL, CHECKS]
docs:
  - titre: GitHub – Modèle de pull request
    url: https://docs.github.com/fr/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository
defis:
  - affirmation: "Un modèle de PR s'applique seulement si on le sélectionne à la main."
    reponse: faux
    explication: "Pour un seul modèle, il préremplit automatiquement la description."
    phrase: "Un modèle trop long : personne ne le remplit."
  - affirmation: "Un modèle rappelle les questions à se poser avant d'ouvrir la PR."
    reponse: vrai
    explication: "Quoi, pourquoi, comment tester."
    phrase: "Trois questions suffisent."
---

## Définition

Un **modèle de pull request** est un **texte pré-rempli** dans la description d'une PR : « Quoi ? Pourquoi ? Comment tester ? ». Il se range dans `.github/pull_request_template.md`.

## Analogie

Un formulaire à remplir : on ne saute pas les questions importantes.

## En pratique

```bash
cat > .github/pull_request_template.md <<'TXT'
Quoi ?
Pourquoi ?
Comment tester ?
TXT
git add .github && git commit -m "Ajoute un modèle de PR"
```

## Pièges courants

- Un modèle trop long : personne ne le remplit.
- Ne pas l'adapter : les cases inutiles restent vides.

## À retenir

- Texte pré-rempli.
- Trois questions suffisent.
