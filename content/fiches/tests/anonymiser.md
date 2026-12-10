---
mot: ANONYMISER
titre: Anonymiser des données
niveau: 2
voir_aussi: [FIXTURE, FAKE]
docs:
  - titre: CNIL – L'anonymisation des données personnelles
    url: https://www.cnil.fr/fr/technologies/lanonymisation-de-donnees-personnelles
defis:
  - affirmation: "Une copie de la base de production peut servir telle quelle aux tests."
    reponse: faux
    explication: "Elle contient des données personnelles réelles."
    phrase: "Une copie de production contient des données personnelles réelles."
  - affirmation: "Remplacer un nom par un autre nom inventé est une façon d'anonymiser."
    reponse: vrai
    explication: "La donnée garde son format, sans désigner personne."
    phrase: "On remplace ce qui désigne une personne par des valeurs inventées."
---

## Définition

**Anonymiser**, c'est transformer des données réelles pour qu'elles ne désignent **plus personne** : noms, e-mails, adresses remplacés par des valeurs inventées. On le fait avant d'utiliser une copie de la production en test, comme l'exige le RGPD.

## Analogie

Flouter les visages sur une photo avant de la publier.

## En Java

```java
import java.util.List;

class Anonymiseur {
    record Client(String nom, String email, int age) {}

    static Client anonymiser(Client c, int numero) {
        // garde l'âge (utile au test), remplace ce qui désigne la personne
        return new Client("Client " + numero, "client" + numero + "@exemple.test", c.age());
    }

    static List<Client> copie(List<Client> prod) {
        return prod.stream().map(c -> anonymiser(c, prod.indexOf(c))).toList();
    }
}
```

## Pièges courants

- Utiliser des données personnelles réelles dans les tests.
- Croire qu'enlever le nom suffit : l'adresse et la date de naissance identifient aussi.

## À retenir

- Une copie de production contient des données personnelles réelles.
- On remplace ce qui désigne une personne par des valeurs inventées.
