---
mot: VALUE
titre: "Valeur et objet valeur"
niveau: 2
voir_aussi: [IMMUTABLE, RECORD, EQUALS, IDENTITY]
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

La **valeur** est la **donnée elle-même** ; Java passe toujours les arguments par valeur, donc par copie. Un **objet valeur** (somme d'argent, date) se compare par son **contenu**, n'a **pas d'identité** propre et est le plus souvent **immuable**.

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
