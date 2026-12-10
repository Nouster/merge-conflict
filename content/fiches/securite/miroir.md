---
mot: MIROIR
titre: Miroir de registre
niveau: 3
voir_aussi: [CONFUSION, TYPOSQUAT, LOCKFILE]
docs:
  - titre: Sonatype – Nexus Repository
    url: https://help.sonatype.com/en/proxy-repository-concepts.html
defis:
  - affirmation: "Un miroir interne télécharge les paquets à chaque installation depuis Internet."
    reponse: faux
    explication: "Il les garde en cache."
    phrase: "Un miroir garde les paquets en cache, utiles même si le registre public tombe."
  - affirmation: "Un miroir peut ne servir que des paquets approuvés."
    reponse: vrai
    explication: "Un filtre en entrée."
    phrase: "Il peut ne servir que des paquets approuvés."
---

## Définition

Un **miroir** (ou proxy) de registre est une **copie interne** d'un registre public (npm, Maven Central, PyPI). Les postes et l'intégration continue n'installent **que** depuis lui. Il garde les paquets en **cache**, peut **filtrer** les paquets autorisés et protège des registres publics en panne.

## Analogie

La réserve d'une cantine : on ne cuisine qu'avec ce qui y est entré et contrôlé.

## En pratique

```bash
npm config set registry https://nexus.entreprise.fr/repository/npm-public/
```

## Pièges courants

- Laisser les postes contourner le miroir pour « gagner du temps ».
- Mettre un miroir sans aucun filtre ni analyse.

## À retenir

- Un miroir garde les paquets en cache, utiles même si le registre public tombe.
- Il peut ne servir que des paquets approuvés.
