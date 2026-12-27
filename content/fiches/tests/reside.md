---
mot: RESIDE
titre: resideInAPackage
niveau: 2
voir_aussi: [PACKAGE, SPEC, NAMING]
docs:
  - titre: "ArchUnit – User Guide"
    url: https://www.archunit.org/userguide/html/000_Index.html
defis:
  - affirmation: "Une règle ArchUnit s'exécute comme un test."
    reponse: vrai
    explication: "Elle casse le build si violée."
    phrase: "La règle d'architecture s'exécute comme un test."
  - affirmation: "`..` désigne seulement le package parent."
    reponse: faux
    explication: "Il vaut pour n'importe quelle suite."
    phrase: "`..` représente une suite quelconque de packages."
---

## Définition

Dans ArchUnit, `resideInAPackage` **sélectionne ou contraint des classes selon leur package**. Le motif `..service..` désigne tout package dont le chemin contient `service`.

## Analogie

Un règlement d'immeuble : tel type de locataire doit habiter tel étage.

## En pratique

```text
// règle ArchUnit : chaque *Repository vit dans la couche persistance
ArchRule regle = classes()
    .that().haveSimpleNameEndingWith("Repository")
    .should().resideInAPackage("..persistence..");  // contrainte d'emplacement

regle.check(new ClassFileImporter().importPackages("com.boutique"));
```

## Pièges courants

- Oublier les `..` du motif : seul le package exact est alors visé.
- Importer le mauvais package racine : la règle ne voit pas les classes attendues.

## À retenir

- `..` représente une suite quelconque de packages.
- La règle d'architecture s'exécute comme un test.
