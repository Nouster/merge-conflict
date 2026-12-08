---
mot: COHESION
titre: Cohésion
niveau: 3
voir_aussi: [COUPLAGE, CLASSE, DELEGATION]
docs:
  - titre: Wikipédia – Cohésion (informatique)
    url: https://fr.wikipedia.org/wiki/Coh%C3%A9sion_(informatique)
  - titre: Wikipédia – SOLID (informatique)
    url: https://fr.wikipedia.org/wiki/SOLID_(informatique)
defis:
  - affirmation: "Plus on découpe en petites classes, meilleure est toujours la cohésion."
    reponse: faux
    explication: "Des dizaines de classes d'une ligne nuisent aussi à la lisibilité."
    phrase: "Découper à l'excès : des dizaines de classes d'une ligne nuisent aussi à la lisibilité."
  - affirmation: "Une classe cohésive n'a qu'une seule raison de changer."
    reponse: vrai
    explication: "C'est le principe de responsabilité unique."
    phrase: "Une classe, une raison de changer."
---

## Définition

La cohésion mesure **à quel point les éléments d'une classe travaillent ensemble vers un même but**. Une classe très cohésive a une seule responsabilité : ses méthodes utilisent les mêmes attributs et servent le même objectif. C'est le **S de SOLID** (principe de responsabilité unique).

## Analogie

Une boîte à outils de plombier contre un tiroir à bazar : dans la première, tout sert à la plomberie ; dans le second, on trouve de tout et on ne sait jamais où chercher.

## En Java

```java
// ✗ Faible cohésion : trois responsabilités dans une seule classe
class GestionFacture {
    double calculerTotal(double[] prix) { double t = 0; for (double p : prix) t += p; return t; }
    String enPdf(double total) { return "%PDF " + total; }
    void envoyerParMail(String pdf, String adresse) { /* SMTP */ }
}

// ✓ Forte cohésion : une classe, une responsabilité
class CalculFacture {
    double total(double[] prix) { double t = 0; for (double p : prix) t += p; return t; }
}

class GenerateurPdf {
    String generer(double total) { return "%PDF " + total; }
}

class Messagerie {
    void envoyer(String contenu, String adresse) { /* SMTP */ }
}
```

## Pièges courants

- Les classes « Manager », « Utils » ou « Helper » qui grossissent sans fin.
- Découper à l'excès : des dizaines de classes d'une ligne nuisent aussi à la lisibilité.

## À retenir

- Une classe, une raison de changer.
- Cohésion forte + couplage faible = code facile à faire évoluer.
- Signe d'alerte : un nom de classe avec « et » dedans, ou des méthodes qui n'utilisent jamais les mêmes attributs.
