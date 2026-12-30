---
mot: IMPORTS
titre: "AutoConfiguration.imports"
niveau: 3
voir_aussi: ["ONCLASS", "ENABLE"]
docs:
  - titre: "Spring Boot – Creating Your Own Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/features/developing-auto-configuration.html
defis:
  - affirmation: "Depuis Boot 3, une auto-configuration peut encore se déclarer dans `spring.factories`."
    reponse: faux
    explication: "Elle n'y est plus lue, il faut le fichier `.imports`."
    phrase: "Garder l'ancien `spring.factories` : Boot 3 n'y cherche plus les auto-configurations."
  - affirmation: "Une classe listée dans ce fichier peut ne pas être appliquée."
    reponse: vrai
    explication: "Ses conditions (`@ConditionalOnClass`…) décident."
    phrase: "Être listée ne suffit pas : les conditions de la classe décident."
---

## Définition

Fichier `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` qui liste les classes d'**auto-configuration** que Boot doit examiner.

## Analogie

La liste des invités à l'entrée : Boot vérifie chaque nom, puis décide qui entre.

## En pratique

```text
# un nom de classe complet par ligne
com.exemple.mail.MailAutoConfiguration
com.exemple.sms.SmsAutoConfiguration
```

## Pièges courants

- Garder l'ancien `spring.factories` : Boot 3 n'y cherche plus les auto-configurations.
- Se tromper dans le nom du fichier : Boot l'ignore sans rien dire.

## À retenir

- Une classe d'auto-configuration par ligne.
- Être listée ne suffit pas : les conditions de la classe décident.
