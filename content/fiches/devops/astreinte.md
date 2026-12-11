---
mot: ASTREINTE
titre: Astreinte (on-call)
niveau: 3
voir_aussi: [ESCALADE, PAGER, ALERTE]
docs:
  - titre: Google SRE Book – Being On-Call
    url: https://sre.google/sre-book/being-on-call/
defis:
  - affirmation: "Une bonne astreinte réveille souvent : c'est la preuve qu'on surveille."
    reponse: faux
    explication: "Trop d'alertes épuisent l'équipe."
    phrase: "Trop d'alertes épuisent l'équipe."
  - affirmation: "L'astreinte tourne dans l'équipe."
    reponse: vrai
    explication: "Pour que personne ne s'épuise."
    phrase: "L'astreinte tourne dans l'équipe."
---

## Définition

L'**astreinte** (on-call) consiste à rester **joignable hors des heures de bureau** pour réagir aux pannes. Elle **tourne** dans l'équipe, avec un relais clair et une compensation.

## Analogie

Le médecin de garde : il dort chez lui, mais son téléphone reste allumé.

## En pratique

```yaml
# planning d'astreinte (exemple)
rotation: hebdomadaire
releve: lundi 10:00
membres: [alice, karim, lea, tom]
```

## Pièges courants

- Une seule personne toujours d'astreinte.
- Des alertes inutiles qui réveillent pour rien.

## À retenir

- L'astreinte tourne dans l'équipe.
- Trop d'alertes épuisent l'équipe.
