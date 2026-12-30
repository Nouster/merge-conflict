---
mot: "MINOR"
titre: "Version mineure"
niveau: 2
voir_aussi: [MAJOR, SEMVER]
docs:
  - titre: "Documentation référence – Version mineure"
    url: https://semver.org/lang/fr/
defis:
  - affirmation: "Une version mineure peut casser l'API stable."
    reponse: faux
    explication: "Elle reste compatible."
    phrase: "Casser la compatibilité dans une version mineure."
  - affirmation: "1.4.2 devient 1.5.0."
    reponse: vrai
    explication: "C'est le deuxième numéro."
    phrase: "C'est le deuxième numéro."
---

## Définition

Le numéro **mineur** monte pour une **nouveauté compatible**.

## Analogie

Une pièce ajoutée à la maison sans toucher aux murs porteurs.

## En pratique

```bash
git tag v2.5.0
```

## Pièges courants

- Casser la compatibilité dans une version mineure.
- Oublier de remettre le correctif à zéro.

## À retenir

- C'est le deuxième numéro.
- La compatibilité est conservée.
