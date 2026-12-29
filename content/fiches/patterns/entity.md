---
mot: ENTITY
titre: Entity (entité)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Entity (entité)
  url: https://martinfowler.com/bliki/EvansClassification.html
defis:
- affirmation: Une entité reste la même quand son nom change.
  reponse: vrai
  explication: Une entité a une identité stable.
  phrase: Une entité a une identité stable.
- affirmation: Deux entités aux mêmes attributs sont forcément la même.
  reponse: faux
  explication: Les comparer par leur identifiant.
  phrase: 'Comparer deux entités par tous leurs attributs : les comparer par leur identifiant.'
---

## Définition

Une entité est un objet **défini par son identité, qui persiste quand ses attributs changent**. Deux entités aux mêmes valeurs restent distinctes.

## Analogie

Une personne reste la même après un déménagement ou un changement de coiffure.

## En Java

```java
class Customer {
    private final long id;
    private String name;
    Customer(long id) { this.id = id; }
    @Override public boolean equals(Object o) { return o instanceof Customer c && c.id == id; } // identité
    @Override public int hashCode() { return Long.hashCode(id); }
}
```

## Pièges courants

- Comparer deux entités par tous leurs attributs : les comparer par leur identifiant.
- Faire de tout objet une entité : modéliser en objet valeur ce qui n'a pas d'identité.

## À retenir

- Une entité a une identité stable.
- Ses attributs peuvent changer.
