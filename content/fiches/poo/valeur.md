---
mot: VALEUR
titre: Objet valeur
niveau: 3
voir_aussi: [IMMUABLE, RECORD, EQUALS, IDENTITE]
docs:
  - titre: Wikipédia – Value object
    url: https://en.wikipedia.org/wiki/Value_object
defis:
  - affirmation: "Deux objets valeur de même contenu sont deux objets différents."
    reponse: faux
    explication: "Ils sont égaux : ce qui compte est le contenu, pas l'identité."
    phrase: "Le rendre modifiable : deux « mêmes valeurs » peuvent diverger."
  - affirmation: "Un objet valeur est souvent immuable."
    reponse: vrai
    explication: "Pour changer, on crée un nouvel objet."
    phrase: "Comparé par contenu, immuable."
---

## Définition

Un **objet valeur** (*value object*) représente une **valeur** (somme d'argent, date, adresse mail) : on le compare par son **contenu**, il n'a **pas d'identité** propre et il est le plus souvent **immuable**.

## Analogie

Un billet de 10 € : peu importe lequel, ils valent la même chose.

## En Java

```java
record Montant(int centimes, String devise) { }

class Demo {
    void exemple() {
        Montant a = new Montant(1000, "EUR");
        Montant b = new Montant(1000, "EUR");
        System.out.println(a.equals(b));   // true : même valeur
    }
}
```

## Pièges courants

- Le rendre modifiable : deux « mêmes valeurs » peuvent diverger.
- Oublier `equals` et `hashCode` : il n'est plus comparé par son contenu.

## À retenir

- Comparé par contenu, immuable.
- Les `record` s'y prêtent bien.
