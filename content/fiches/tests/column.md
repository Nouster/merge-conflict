---
mot: COLUMN
titre: "@Column"
niveau: 2
voir_aussi: [DATABASE, ANNOTATION, PARAMETER]
docs:
  - titre: "Jakarta Persistence – Column"
    url: https://jakarta.ee/specifications/persistence/3.1/apidocs/jakarta.persistence/jakarta/persistence/column
defis:
  - affirmation: "Un mapping JPA se vérifie avec une vraie base de données."
    reponse: vrai
    explication: "Un mock n'exécute aucune requête."
    phrase: "Seule une vraie base révèle un désaccord."
  - affirmation: "`nullable = false` déclenche une validation Java dès qu'on construit l'objet."
    reponse: faux
    explication: "C'est la base qui refuse la valeur."
    phrase: "Croire que `nullable = false` valide l'objet en Java avant l'enregistrement."
---

## Définition

**`@Column`** décrit **la colonne liée à un champ d'entité** : nom, longueur, unicité, valeur obligatoire. Un test avec une base vérifie que le mapping et le schéma s'accordent.

## Analogie

L'étiquette d'un classeur : elle dit où ranger chaque fiche et ce que la case accepte.

## En pratique

```text
@Entity
class Client {
    @Id Long id;

    @Column(name = "email", nullable = false, unique = true)
    String email;
}
```

## Pièges courants

- Croire que `nullable = false` valide l'objet en Java avant l'enregistrement.
- Ne tester le mapping qu'avec des dépôts simulés.

## À retenir

- `@Column` règle le lien champ-colonne.
- Seule une vraie base révèle un désaccord.
