---
mot: DIRTY
titre: "Dirty checking"
niveau: 2
voir_aussi: ["SORT", "MAP"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une entité modifiée dans une transaction est mise à jour sans save explicite."
    reponse: vrai
    explication: "Le contexte de persistance détecte les changements au flush."
    phrase: "Une entité gérée est suivie automatiquement."
  - affirmation: "Il faut toujours appeler save pour qu'un changement soit enregistré."
    reponse: faux
    explication: "Pour une entité gérée, la modification est détectée seule."
    phrase: "Une modification hors transaction n'est pas synchronisée."
---

## Définition

Mécanisme JPA qui **repère** les entités modifiées dans une transaction et envoie les **UPDATE** nécessaires au flush.

## Analogie

Comme un correcteur qui repère seulement les pages où l'on a barré un mot.

## En Java

```java
@Transactional
public void renommer(long id) {
    Produit p = repo.findById(id).orElseThrow();
    p.setNom("stylo"); // pas de save : la modification est détectée
}
```

## Pièges courants

- Une modification hors transaction n'est pas synchronisée.
- Un objet détaché n'est pas suivi par le contexte de persistance.

## À retenir

- Une entité gérée est suivie automatiquement.
- Le flush envoie les UPDATE à la base.
