---
mot: ATLANTIS
titre: Atlantis
niveau: 3
voir_aussi: [PLAN, APPLY, LOCK]
docs:
  - titre: Documentation d'Atlantis
    url: https://www.runatlantis.io/docs/
defis:
  - affirmation: "Atlantis applique les changements dès qu'on ouvre une pull request."
    reponse: faux
    explication: "Il publie d'abord le plan."
    phrase: "Autoriser `apply` sans approbation : n'importe qui peut modifier la production."
  - affirmation: "Atlantis verrouille un dossier tant que sa pull request est ouverte."
    reponse: vrai
    explication: "Pour éviter deux plans concurrents."
    phrase: "Il verrouille le dossier pendant la pull request."
---

## Définition

**Atlantis** est un serveur libre qui pilote Terraform **depuis les pull requests** : il publie le plan en commentaire, et on lance l'application en commentant `atlantis apply`. Il **verrouille** chaque dossier tant que la pull request est ouverte.

## Analogie

Un greffier qui lit le projet à voix haute, puis attend la signature avant de l'enregistrer.

## En pratique

```yaml
# atlantis.yaml
version: 3
projects:
  - dir: envs/prod
    apply_requirements: [approved, mergeable]
```

## Pièges courants

- Autoriser `apply` sans approbation : n'importe qui peut modifier la production.
- Oublier qu'un dossier reste verrouillé tant que la pull request n'est pas fermée.

## À retenir

- Atlantis publie le plan et applique depuis la pull request.
- Il verrouille le dossier pendant la pull request.
