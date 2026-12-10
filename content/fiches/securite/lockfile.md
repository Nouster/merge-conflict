---
mot: LOCKFILE
titre: Fichier de verrouillage
niveau: 3
voir_aussi: [EPINGLER, PROVENANCE, SCA]
docs:
  - titre: npm – package-lock.json
    url: https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json
defis:
  - affirmation: "Le fichier de verrouillage est inutile en intégration continue."
    reponse: faux
    explication: "C'est là qu'il compte le plus."
    phrase: "En intégration continue, on installe strictement depuis lui."
  - affirmation: "Le lockfile contient l'empreinte de chaque archive."
    reponse: vrai
    explication: "Une archive modifiée est refusée."
    phrase: "Le lockfile fige versions et empreintes."
---

## Définition

Un **lockfile** (`package-lock.json`, `poetry.lock`, `Cargo.lock`) **fige** la version exacte de chaque dépendance, directe ou indirecte, et son **empreinte**. Tout le monde installe ainsi exactement la même chose, et une archive altérée est refusée. En intégration continue, on installe **strictement** depuis lui.

## Analogie

La liste de courses avec la marque, le poids et le code-barres exacts.

## En pratique

```bash
npm ci    # installe exactement le lockfile, échoue s'il ne correspond pas
```

## Pièges courants

- Ne pas committer le lockfile.
- Utiliser `npm install` en intégration continue, qui peut le modifier.

## À retenir

- Le lockfile fige versions et empreintes.
- En intégration continue, on installe strictement depuis lui.
