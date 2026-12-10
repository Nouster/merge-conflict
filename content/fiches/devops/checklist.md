---
mot: CHECKLIST
titre: Checklist de mise en ligne
niveau: 1
voir_aussi: [FUMEE, ANNONCE, DEPLOIEMENT]
docs:
  - titre: Google SRE Book – Release Engineering
    url: https://sre.google/sre-book/release-engineering/
defis:
  - affirmation: "Une checklist sert aux débutants ; les experts n'en ont pas besoin."
    reponse: faux
    explication: "Les pilotes de ligne en suivent une à chaque vol."
    phrase: "Même les experts en suivent une à chaque fois."
  - affirmation: "Une étape qu'on peut automatiser n'a plus besoin d'être sur la liste."
    reponse: vrai
    explication: "Le script la fait à chaque fois."
    phrase: "Une étape qu'on peut automatiser sort de la liste."
---

## Définition

Une **checklist** est une liste de points à **cocher un par un** avant une action risquée, comme une mise en ligne : sauvegarde faite, annonce envoyée, test de fumée prêt.

## Analogie

La liste qu'un pilote lit à voix haute avant chaque décollage.

## En pratique

```bash
# checklist.md, cochée avant chaque mise en ligne
# [ ] sauvegarde de la base faite
# [ ] annonce envoyée
# [ ] test de fumée prêt
echo "Checklist relue"
```

## Pièges courants

- Une liste trop longue : personne ne la lit vraiment.
- Garder sur la liste une étape qu'un script pourrait faire.

## À retenir

- Une étape qu'on peut automatiser sort de la liste.
- Même les experts en suivent une à chaque fois.
