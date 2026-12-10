---
mot: PROVENANCE
titre: Provenance d'un artefact
niveau: 3
voir_aussi: [SLSA, SIGSTORE, LOCKFILE]
docs:
  - titre: SLSA – Provenance
    url: https://slsa.dev/spec/v1.0/provenance
defis:
  - affirmation: "Le nom et la version d'un paquet suffisent à prouver d'où il vient."
    reponse: faux
    explication: "N'importe qui peut publier sous un nom."
    phrase: "La provenance prouve quel code et quelle machine ont produit le paquet."
  - affirmation: "La provenance dit quel code source et quelle machine ont produit le paquet."
    reponse: vrai
    explication: "Une preuve signée."
    phrase: "Un nom de paquet ne prouve rien à lui seul."
---

## Définition

La **provenance** est une **preuve vérifiable** de l'origine d'un artefact : quel dépôt, quel commit, quelle machine de construction, quelle recette. Signée au moment du build, elle permet de vérifier qu'un paquet vient bien du code annoncé, et pas d'un poste compromis.

## Analogie

Le certificat d'origine d'un fromage AOP : quelle ferme, quel lait, quelle cave.

## En pratique

```bash
# Publier un paquet npm avec sa provenance depuis l'intégration continue
npm publish --provenance --access public
# Vérifier les signatures et provenances des paquets installés
npm audit signatures
```

## Pièges courants

- Publier un paquet depuis son poste au lieu de l'intégration continue.
- Croire qu'un nom connu prouve l'origine d'un paquet.

## À retenir

- La provenance prouve quel code et quelle machine ont produit le paquet.
- Un nom de paquet ne prouve rien à lui seul.
