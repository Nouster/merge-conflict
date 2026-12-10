---
mot: BACKDOOR
titre: Porte dérobée
niveau: 3
voir_aussi: [MAINTENEUR, POSTINSTALL, PROVENANCE]
docs:
  - titre: CISA – XZ Utils (CVE-2024-3094)
    url: https://www.cisa.gov/news-events/alerts/2024/03/29/reported-supply-chain-compromise-affecting-xz-utils-data-compression-library-cve-2024-3094
defis:
  - affirmation: "Une porte dérobée se voit forcément dans le code source."
    reponse: faux
    explication: "Elle peut se cacher dans les fichiers de build."
    phrase: "Une porte dérobée peut se cacher hors du code source, dans le build."
  - affirmation: "La porte dérobée de xz-utils a été trouvée à cause d'une lenteur."
    reponse: vrai
    explication: "Une demi-seconde suspecte."
    phrase: "Celle de xz-utils a été trouvée à cause d'une lenteur."
---

## Définition

Une **porte dérobée** (backdoor) est un **accès caché** glissé dans un logiciel pour y revenir plus tard. En 2024, celle de **xz-utils** avait été introduite par un contributeur patient, au bout de deux ans, cachée dans des fichiers de test et le script de build. Elle visait les serveurs SSH.

## Analogie

Une porte de service secrète ajoutée par un ouvrier pendant les travaux.

## En pratique

```bash
# Comparer l'archive publiée au dépôt Git : des fichiers en plus sont suspects
diff <(tar tzf xz-5.6.1.tar.gz | sed 's|^[^/]*/||' | sort) <(git ls-files | sort)
```

## Pièges courants

- Construire à partir d'archives publiées sans les comparer au dépôt source.
- Ignorer une lenteur inexpliquée apparue après une mise à jour.

## À retenir

- Une porte dérobée peut se cacher hors du code source, dans le build.
- Celle de xz-utils a été trouvée à cause d'une lenteur.
