---
mot: DUPLIQUER
titre: Dupliquer un environnement
niveau: 1
voir_aussi: [RECONSTRUIRE, TFVARS, MODULE]
docs:
  - titre: Documentation de Terraform – Gérer plusieurs environnements
    url: https://developer.hashicorp.com/terraform/language/modules/develop/composition
defis:
  - affirmation: "Pour dupliquer la production, on copie les serveurs à la main."
    reponse: faux
    explication: "On rejoue le même code."
    phrase: "Copier-coller les fichiers pour chaque environnement : ils divergent vite."
  - affirmation: "Le même code avec d'autres variables donne un environnement de test fidèle."
    reponse: vrai
    explication: "Taille et noms changent."
    phrase: "On évite les copies manuelles qui divergent."
---

## Définition

**Dupliquer**, c'est créer un environnement (test, démo) **identique** à la production à partir du **même code**, en ne changeant que quelques variables : taille des machines, noms, région.

## Analogie

Un moule à gâteau : autant de gâteaux identiques que l'on veut.

## En pratique

```bash
terraform apply -var-file=prod.tfvars
terraform apply -var-file=test.tfvars
```

## Pièges courants

- Copier-coller les fichiers pour chaque environnement : ils divergent vite.
- Oublier de séparer les états : le test écrase la production.

## À retenir

- Même code, autres variables : un environnement identique.
- On évite les copies manuelles qui divergent.
