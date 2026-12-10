---
mot: VALIDEUR
titre: Valideur
niveau: 3
voir_aussi: [APPROBATION, RELECTURE, AUTOMERGE]
docs:
  - titre: GitHub – Fichier CODEOWNERS
    url: https://docs.github.com/fr/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners
defis:
  - affirmation: "Le valideur peut être l'auteur de la pull request."
    reponse: faux
    explication: "Il doit être quelqu'un d'autre."
    phrase: "Désigner une seule personne pour tout : elle devient un goulot d'étranglement."
  - affirmation: "Un fichier CODEOWNERS désigne les valideurs obligatoires d'un dossier."
    reponse: vrai
    explication: "Par exemple l'équipe réseau."
    phrase: "CODEOWNERS désigne les valideurs obligatoires."
---

## Définition

Le **valideur** est la personne qui **relit et accepte** une pull request avant sa fusion. Pour l'infrastructure, on désigne souvent des valideurs obligatoires par dossier (l'équipe réseau pour `reseau/`), avec un fichier CODEOWNERS.

## Analogie

Le second pilote qui relit la check-list à voix haute.

## En pratique

```bash
cat .github/CODEOWNERS
# /envs/prod/   @exemple/equipe-plateforme
# /reseau/      @exemple/equipe-reseau
```

## Pièges courants

- Désigner une seule personne pour tout : elle devient un goulot d'étranglement.
- Valider sans lire le plan joint à la pull request.

## À retenir

- Le valideur n'est pas l'auteur.
- CODEOWNERS désigne les valideurs obligatoires.
