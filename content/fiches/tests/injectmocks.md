---
mot: INJECTMOCKS
titre: "@InjectMocks"
niveau: 2
voir_aussi: [MOCK, MOCKITO]
docs:
  - titre: Mockito – @InjectMocks
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/InjectMocks.html
defis:
  - affirmation: "`@InjectMocks` signale une erreur claire s'il ne trouve pas comment injecter."
    reponse: faux
    explication: "Il échoue souvent en silence."
    phrase: "`@InjectMocks` échoue souvent en silence."
  - affirmation: "`@InjectMocks` passe les champs `@Mock` au constructeur de la classe testée."
    reponse: vrai
    explication: "Il crée l'objet testé."
    phrase: "`@InjectMocks` crée l'objet testé avec les doublures `@Mock`."
---

## Définition

`@InjectMocks` crée l'**objet testé** et lui **passe** les doublures déclarées avec `@Mock` (par constructeur, sinon par setter ou par champ). On l'active avec `MockitoExtension` ou `MockitoAnnotations.openMocks`.

## Analogie

Monter un meuble avec les pièces du sachet : l'outil trouve où va chaque vis.

## En Java

```java
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class InscriptionTest {
    interface Mail { void envoyer(String a); }
    static class Inscription {
        private final Mail mail;
        Inscription(Mail mail) { this.mail = mail; }
        void inscrire(String a) { mail.envoyer(a); }
    }

    @Mock Mail mail;
    @InjectMocks Inscription inscription;   // créée avec le mock passé au constructeur

    @Test
    void envoieUnMail() {
        inscription.inscrire("ada@ex.fr");
        verify(mail).envoyer("ada@ex.fr");
    }
}
```

## Pièges courants

- Oublier `@ExtendWith(MockitoExtension.class)` : les champs restent `null`.
- Compter sur une injection qui échoue en silence : en cas de doute, appeler le constructeur soi-même.

## À retenir

- `@InjectMocks` crée l'objet testé avec les doublures `@Mock`.
- `@InjectMocks` échoue souvent en silence.
