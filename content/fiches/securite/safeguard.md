---
mot: SAFEGUARD
titre: "Protéger"
niveau: 1
voir_aussi: [BACKUP, PRIVACY, ENCRYPT]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Un antivirus suffit à protéger toutes les données."
    reponse: faux
    explication: "Il faut plusieurs barrières."
    phrase: "Une protection seule peut échouer."
  - affirmation: "La défense en profondeur superpose des mesures."
    reponse: vrai
    explication: "Si l'une cède, les autres restent."
    phrase: "Superposer les mesures limite les dégâts."
---

## Définition

**Safeguard** signifie **protéger**, et désigne aussi une mesure de protection. On combine plusieurs barrières pour qu'une seule défaillance ne suffise pas.

## Analogie

Une ceinture et des airbags : deux protections valent mieux qu'une.

## En pratique

```yaml
protections:
  - mots de passe uniques
  - second facteur
  - sauvegarde hors ligne
```

## Pièges courants

- Compter sur un seul outil.
- Protéger sans vérifier que la protection fonctionne.

## À retenir

- Une protection seule peut échouer.
- Superposer les mesures limite les dégâts.
