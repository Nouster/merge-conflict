---
mot: KEYLOGGER
titre: "Enregistreur de frappe"
niveau: 1
voir_aussi: [SPYWARE, MALWARE, MFA]
docs:
  - titre: Cybermalveillance – Virus informatique
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/virus-informatique
defis:
  - affirmation: "Un keylogger ne peut être qu'un logiciel."
    reponse: faux
    explication: "Il existe des modèles matériels."
    phrase: "Un keylogger capture ce qu'on tape."
  - affirmation: "La MFA réduit l'utilité d'un mot de passe volé par keylogger."
    reponse: vrai
    explication: "L'attaquant n'a pas le second facteur."
    phrase: "Un second facteur limite les dégâts d'un mot de passe capturé."
---

## Définition

Un **keylogger** **enregistre les touches tapées**, pour voler mots de passe et messages. Il peut être un logiciel ou un petit boîtier branché sur le clavier.

## Analogie

Quelqu'un qui lit par-dessus votre épaule et note tout.

## En pratique

```bash
# Examiner les périphériques branchés : un adaptateur inconnu est suspect
lsusb
```

## Pièges courants

- Saisir ses mots de passe sur un ordinateur public.
- Croire que le clavier virtuel protège de tout espion.

## À retenir

- Un keylogger capture ce qu'on tape.
- Un second facteur limite les dégâts d'un mot de passe capturé.
