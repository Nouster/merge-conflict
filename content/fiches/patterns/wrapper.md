---
mot: WRAPPER
titre: Wrapper (enveloppe)
niveau: 2
voir_aussi: [DECORATEUR, ADAPTATEUR, PROXY]
docs:
  - titre: Refactoring.Guru – Décorateur
    url: https://refactoring.guru/fr/design-patterns/decorator
defis:
  - affirmation: "Un wrapper qui traduit une interface est un Adaptateur."
    reponse: vrai
    explication: "Ajouter : Décorateur ; contrôler : Proxy."
    phrase: "Ajouter : Décorateur ; traduire : Adaptateur ; contrôler : Proxy."
  - affirmation: "C'est la forme du code qui distingue les patrons de type wrapper."
    reponse: faux
    explication: "C'est l'intention."
    phrase: "Nommer un patron d'après la forme du code : c'est l'intention qui le distingue."
---

## Définition

Un **wrapper** est un objet qui **en enveloppe un autre** et lui transmet les appels. Trois patrons ont cette forme ; ce qui les distingue, c'est l'**intention** : le **Décorateur** ajoute un comportement, l'**Adaptateur** traduit une interface, le **Proxy** contrôle l'accès.

## Analogie

Un cadeau emballé, un adaptateur de prise et un vigile à l'entrée : tous se placent devant quelque chose, pour des raisons différentes.

## En Java

```java
interface Source { String lire(); }

class Fichier implements Source { public String lire() { return "données"; } }

class Majuscules implements Source {          // wrapper : enveloppe une Source
    private final Source cible;
    Majuscules(Source cible) { this.cible = cible; }
    public String lire() { return cible.lire().toUpperCase(); } // intention : ajouter (Décorateur)
}

class Demo {
    public static void main(String[] args) {
        System.out.println(new Majuscules(new Fichier()).lire()); // DONNÉES
    }
}
```

## Pièges courants

- Nommer un patron d'après la forme du code : c'est l'intention qui le distingue.
- Empiler dix wrappers : la pile d'appels devient illisible au débogage.

## À retenir

- Un objet autour d'un autre.
- Ajouter : Décorateur ; traduire : Adaptateur ; contrôler : Proxy.
