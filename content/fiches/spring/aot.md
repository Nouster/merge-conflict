---
mot: AOT
titre: AOT
niveau: 3
voir_aussi: [NATIVE, GRAALVM, AUTOCONFIG]
docs:
  - titre: Spring Framework – Ahead of Time Optimizations
    url: https://docs.spring.io/spring-framework/reference/core/aot.html
defis:
  - affirmation: "AOT signifie que Spring compile l'application à chaque démarrage."
    reponse: faux
    explication: "Il analyse les beans au build, avant l'exécution."
    phrase: "Changer un profil au démarrage et croire que tout suit : certaines conditions sont figées."
  - affirmation: "Les conditions de configuration sont évaluées au build avec AOT."
    reponse: vrai
    explication: "Elles ne changent plus au démarrage."
    phrase: "Le travail passe du démarrage au build."
---

## Définition

L'**AOT** (Ahead Of Time, « en avance ») **fait faire au build ce que Spring ferait au démarrage** : analyser les beans et générer le code de configuration. Indispensable pour une image native, et il accélère un peu le démarrage.

## Analogie

Préparer ses ingrédients la veille plutôt qu'au moment du service.

## En pratique

```bash
./mvnw spring-boot:process-aot      # génère le code de configuration avant l'exécution
```

## Pièges courants

- Changer un profil au démarrage et croire que tout suit : certaines conditions sont figées.
- Oublier que les beans créés dynamiquement ne se voient pas à l'analyse.

## À retenir

- Le travail passe du démarrage au build.
- Nécessaire pour le natif.
