---
mot: JVM
titre: "JVM"
niveau: 1
voir_aussi: ["ARGS", "CLASS"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "java -Xmx règle la mémoire maximale de la JVM."
    reponse: vrai
    explication: "L'option -Xmx fixe la taille maximale du tas."
    phrase: "Exécute le bytecode"
  - affirmation: "La JVM transforme le code source en langage machine à la compilation."
    reponse: faux
    explication: "C'est javac qui produit le bytecode ; la JVM l'exécute."
    phrase: "La prendre pour le compilateur : `javac` compile, la JVM exécute."
---

## Définition

La **JVM** (Java Virtual Machine) exécute le bytecode Java et gère la mémoire et le ramasse-miettes.

## Analogie

Comme un interprète simultané qui traduit un discours pour l'auditoire.

## En pratique

```bash
# lance l'application avec 512 Mo de mémoire maximum
java -Xmx512m -jar app.jar
```

## Pièges courants

- La prendre pour le compilateur : `javac` compile, la JVM exécute.
- Lancer un bytecode trop récent : une JVM plus ancienne le refuse.

## À retenir

- Exécute le bytecode
- Réglages via options -X
