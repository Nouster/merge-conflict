---
mot: INVISIBLE
titre: Proxy invisible
niveau: 2
voir_aussi: [PROXY, ENVELOPPE, INTERCEPTEUR]
docs:
  - titre: Refactoring.Guru – Proxy
    url: https://refactoring.guru/fr/design-patterns/proxy
defis:
  - affirmation: "Le client doit savoir qu'il parle à un proxy."
    reponse: faux
    explication: "Le proxy a la même interface : le client ne voit pas la différence."
    phrase: "Le proxy a la même interface que l'objet réel."
  - affirmation: "On peut ajouter un proxy sans modifier le code client."
    reponse: vrai
    explication: "Il suffit de lui donner le proxy à la place de l'objet réel."
    phrase: "On ajoute un proxy sans modifier le code client."
---

## Définition

Un proxy a **exactement la même interface** que l'objet réel : pour le client, il est **invisible**. Le client appelle les mêmes méthodes, sans savoir qu'un intermédiaire contrôle, retarde ou journalise ses appels.

## Analogie

Un standard téléphonique : tu composes le numéro de la personne, le standard filtre l'appel sans que tu t'en rendes compte.

## En Java

```java
interface Banque { double solde(String compte); }

class BanqueReelle implements Banque {
    public double solde(String compte) { return 100; }
}

class BanqueJournalisee implements Banque {   // même interface : invisible pour le client
    private final Banque reelle = new BanqueReelle();
    public double solde(String compte) {
        System.out.println("consultation de " + compte);
        return reelle.solde(compte);
    }
}
```

## Pièges courants

- Donner au proxy des méthodes en plus : le client doit alors savoir qu'il a un proxy.
- Oublier qu'un proxy invisible peut cacher une lenteur, par exemple un appel réseau.

## À retenir

- Le proxy a la même interface que l'objet réel.
- On ajoute un proxy sans modifier le code client.
