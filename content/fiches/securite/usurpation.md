---
mot: USURPATION
titre: Usurpation d'identité
niveau: 1
voir_aussi: [HAMECONNAGE, EXPEDITEUR, AUTHENTIFIER]
docs:
  - titre: Cybermalveillance.gouv.fr – Usurpation d'identité
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/usurpation-identite-que-faire
defis:
  - affirmation: "L'usurpation ne vise que les particuliers."
    reponse: faux
    explication: "Elle vise aussi les entreprises et les machines."
    phrase: "L'usurpation vise particuliers, entreprises et machines."
  - affirmation: "Rappeler la personne par un numéro connu déjoue l'usurpation."
    reponse: vrai
    explication: "On change de canal."
    phrase: "Rappeler par un numéro connu déjoue l'usurpation."
---

## Définition

L'**usurpation** consiste à **se faire passer pour un autre** : une banque, un collègue, un dirigeant, ou une machine (spoofing). C'est le cœur de l'hameçonnage. La parade : **vérifier par un autre canal**, et côté technique, authentifier fortement.

## Analogie

L'imposteur qui se présente au guichet avec la carte d'identité d'un autre.

## En pratique

```bash
# Vérifier qu'un courriel a bien été signé par son domaine (DKIM)
grep -i "^Authentication-Results:" message.eml | grep -o "dkim=[a-z]*"
```

## Pièges courants

- Valider un virement demandé par courriel « du patron » sans le rappeler.
- Croire qu'une adresse ou un numéro affiché prouve l'identité.

## À retenir

- Rappeler par un numéro connu déjoue l'usurpation.
- L'usurpation vise particuliers, entreprises et machines.
