---
mot: SHELL
titre: "Shell"
niveau: 1
voir_aussi: [CANCEL, EVENT, LOG]
docs:
  - titre: "GitHub Docs – Shell"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "La clé `shell` choisit l'interpréteur d'une étape."
    reponse: vrai
    explication: "bash, sh et PowerShell en sont."
    phrase: "Exécute les commandes."
  - affirmation: "`sh` et `bash` acceptent exactement la même syntaxe."
    reponse: faux
    explication: "Une variable sans guillemets se découpe sur les espaces."
    phrase: "`sh` n'est pas `bash` : certaines syntaxes n'y existent pas."
---

## Définition

Le **shell** interprète les commandes tapées ou écrites dans un script. bash, sh et PowerShell en sont.

## Analogie

L'interprète entre soi et le système.

## En pratique

```yaml
- run: echo "$PWD"
  shell: bash    # choisit l'interpréteur
```

## Pièges courants

- `sh` n'est pas `bash` : certaines syntaxes n'y existent pas.
- Une variable sans guillemets se découpe sur les espaces.

## À retenir

- Exécute les commandes.
- Choisi par étape.
