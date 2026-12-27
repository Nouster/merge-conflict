---
mot: BYTES
titre: Octets (bytes)
niveau: 2
voir_aussi: [FILE, EXPECTED, ACTUAL]
docs:
  - titre: "Javadoc – Files"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html
defis:
  - affirmation: "En UTF-8, un caractère peut occuper plusieurs octets."
    reponse: vrai
    explication: "C'est le cas de é."
    phrase: "Un caractère peut occuper plusieurs octets."
  - affirmation: "`assertEquals` compare le contenu de deux tableaux d'octets."
    reponse: faux
    explication: "Il faut `assertArrayEquals`."
    phrase: "Pour des tableaux d'octets, `assertArrayEquals`."
---

## Définition

Les **bytes** (octets) sont la forme brute d'un fichier, d'une image ou d'un message réseau. Un test les compare **un à un** pour vérifier un contenu binaire ou un encodage.

## Analogie

Comparer deux colliers perle par perle, sans se fier à leur allure générale.

## En Java

```java
import static java.nio.charset.StandardCharsets.UTF_8;
import static org.junit.jupiter.api.Assertions.assertArrayEquals;

import org.junit.jupiter.api.Test;

class EncodageTest {
    @Test
    void unAccentTientSurDeuxOctets() {
        byte[] attendu = {(byte) 0xC3, (byte) 0xA9};
        assertArrayEquals(attendu, "é".getBytes(UTF_8)); // comparaison octet par octet
    }
}
```

## Pièges courants

- Comparer deux tableaux avec `assertEquals` : ce sont les références qui sont comparées.
- Oublier de préciser l'encodage en convertissant du texte.

## À retenir

- Pour des tableaux d'octets, `assertArrayEquals`.
- Un caractère peut occuper plusieurs octets.
