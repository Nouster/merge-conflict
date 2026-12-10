---
mot: PASSERELLE
titre: Passerelle (gateway)
niveau: 2
voir_aussi: [FACADE, ADAPTATEUR, EXTERNE]
docs:
  - titre: Martin Fowler – Gateway
    url: https://martinfowler.com/articles/gateway-pattern.html
defis:
  - affirmation: "Une passerelle expose au reste du code les types de l'API extérieure."
    reponse: faux
    explication: "Elle les traduit en types à nous."
    phrase: "Une passerelle traduit l'API extérieure en types à nous."
  - affirmation: "Une passerelle permet de tester le code sans appeler le vrai service extérieur."
    reponse: vrai
    explication: "On la remplace par une fausse."
    phrase: "On remplace la passerelle par une fausse pour tester."
---

## Définition

Une **passerelle** (*gateway*) est un objet qui **encapsule l'accès à un système extérieur** : une API de paiement, un service météo. Le reste du code l'appelle avec ses propres types, sans connaître le protocole.

## Analogie

Un interprète à l'aéroport : tu lui parles français, il s'occupe du reste.

## En Java

```java
interface PasserellePaiement { boolean payer(String carte, double montant); }

class PasserelleBanqueX implements PasserellePaiement {
    public boolean payer(String carte, double montant) {
        // ici : appel HTTP, format JSON, codes d'erreur propres à la banque
        System.out.println("appel API BanqueX : " + montant);
        return true;   // traduit leur réponse en un simple booléen
    }
}
```

## Pièges courants

- Laisser les types de l'API extérieure se répandre dans tout le code.
- Mettre une logique métier dans la passerelle.

## À retenir

- Une passerelle traduit l'API extérieure en types à nous.
- On remplace la passerelle par une fausse pour tester.
