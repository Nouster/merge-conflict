---
mot: MONOREPO
titre: Monorepo
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Monorepo
  url: https://git-scm.com/docs/git-sparse-checkout
defis:
- affirmation: Dans un monorepo, un seul commit peut modifier une API et son client.
  reponse: vrai
  explication: Un commit peut couvrir plusieurs projets.
  phrase: Un commit peut couvrir plusieurs projets
- affirmation: Un monorepo oblige à déployer tous ses services en même temps.
  reponse: faux
  explication: Un dépôt unique peut contenir des services déployés séparément.
  phrase: 'Confondre monorepo et monolithe : un dépôt unique peut contenir des services déployés séparément.'
---

## Définition

Un monorepo est un **dépôt unique pour plusieurs projets**. Il facilite les changements transverses, au prix d'un outillage qui ne reconstruit que ce qui a changé.

## Analogie

Une seule grande maison partagée plutôt qu'un studio par personne.

## En pratique

```bash
git clone --filter=blob:none URL app
cd app
# n'extraire que les dossiers utiles
git sparse-checkout set services/api
ls
```

## Pièges courants

- Confondre monorepo et monolithe : un dépôt unique peut contenir des services déployés séparément.
- Tout tester à chaque commit : il faut cibler les projets touchés par le changement.

## À retenir

- Un commit peut couvrir plusieurs projets
- L'outillage doit cibler ce qui change
