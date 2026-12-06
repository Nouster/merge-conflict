---
mot: STRUCTURE
titre: Patrons de structure
niveau: 1
voir_aussi: [ADAPTATEUR, DECORATEUR, FACADE, CREATION, COMPOSITE]
docs:
  - titre: Refactoring.Guru – Patrons structurels
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
---

## Définition

Les **patrons de structure** décrivent comment **assembler** classes et objets en ensembles plus grands, tout en gardant ces ensembles souples. Le GoF en décrit sept : **Adaptateur**, **Pont**, **Composite**, **Décorateur**, **Façade**, **Poids-mouche** et **Proxy**. La plupart reposent sur la composition et la délégation.

## Analogie

Des briques de construction : les mêmes pièces s'emboîtent de mille façons, grâce à des points d'attache standard.

## En Java

```java
interface Source {
    String lire();
}

class Fichier implements Source {
    public String lire() { return "données"; }
}

// Décorateur : ajoute un comportement en enveloppant
class Chiffre implements Source {
    private final Source source;
    Chiffre(Source source) { this.source = source; }
    public String lire() { return new StringBuilder(source.lire()).reverse().toString(); }
}

// Proxy : contrôle l'accès
class Cache implements Source {
    private final Source source;
    private String memo;
    Cache(Source source) { this.source = source; }
    public String lire() {
        if (memo == null) memo = source.lire();
        return memo;
    }
}

// Les objets s'assemblent : new Cache(new Chiffre(new Fichier())).lire();
```

## Pièges courants

- Empiler les enveloppes jusqu'à rendre le code illisible.
- Utiliser l'héritage là où une composition suffirait.
- Confondre les patrons qui ont la même forme (Décorateur et Proxy) : c'est l'intention qui les distingue.

## À retenir

- Sept patrons : Adaptateur, Pont, Composite, Décorateur, Façade, Poids-mouche, Proxy.
- Assembler des objets plutôt qu'hériter.
- Même forme, intentions différentes.
