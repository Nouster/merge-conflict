---
mot: ORIGIN
titre: Origine
niveau: 1
voir_aussi: [LOCATION, UPGRADE]
docs:
  - titre: MDN – Origine (glossaire)
    url: https://developer.mozilla.org/en-US/docs/Glossary/Origin
defis:
  - affirmation: "Changer seulement le port d'une URL change son origine."
    reponse: vrai
    explication: "Le port fait partie de l'origine, au même titre que le protocole et le domaine."
    phrase: "Oublier le port : deux ports différents donnent deux origines distinctes."
  - affirmation: "http et https partagent la même origine."
    reponse: faux
    explication: "Le protocole est l'un des trois éléments de l'origine."
    phrase: "Croire que http et https sont la même origine : le protocole fait partie de l'origine."
---

## Définition

L'**origine** d'une URL est le trio **protocole + domaine + port**, par exemple `https://exemple.fr:443`. Deux URL ont la même origine seulement si ces trois éléments sont identiques ; le navigateur s'en sert pour isoler les sites entre eux.

## Analogie

Une adresse complète : même rue, même immeuble, même porte. Changer un seul de ces éléments mène ailleurs.

## En pratique

```text
https://exemple.fr      -> origine A
http://exemple.fr       -> autre origine (protocole différent)
https://api.exemple.fr  -> autre origine (domaine différent)
```

## Pièges courants

- Croire que http et https sont la même origine : le protocole fait partie de l'origine.
- Oublier le port : deux ports différents donnent deux origines distinctes.

## À retenir

- L'origine = protocole + domaine + port.
- Un changement d'un seul des trois suffit à changer d'origine.
