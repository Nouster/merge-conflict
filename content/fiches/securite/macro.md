---
mot: MACRO
titre: "Macro"
niveau: 1
voir_aussi: [VIRUS, ATTACHMENT, PHISHING]
docs:
  - titre: Cybermalveillance – Virus informatique
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/virus-informatique
defis:
  - affirmation: "Un document Word ne peut contenir que du texte et des images."
    reponse: faux
    explication: "Il peut embarquer des macros."
    phrase: "Une macro est du code qui s'exécute depuis un document."
  - affirmation: "Un document qui exige d'activer les macros pour s'afficher est suspect."
    reponse: vrai
    explication: "C'est un appât classique."
    phrase: "On n'active pas les macros d'un document inattendu."
---

## Définition

Une **macro** est un **petit programme intégré à un document** pour automatiser des tâches. Venue d'un inconnu, elle peut installer un logiciel malveillant.

## Analogie

Une recette glissée dans un colis, que la machine exécuterait sans réfléchir.

## En pratique

```bash
# Repérer une macro sans ouvrir le document (oletools)
olevba facture.docm
```

## Pièges courants

- Cliquer sur « Activer le contenu » parce que le document le demande.
- Croire qu'un document bureautique ne peut pas exécuter de code.

## À retenir

- Une macro est du code qui s'exécute depuis un document.
- On n'active pas les macros d'un document inattendu.
