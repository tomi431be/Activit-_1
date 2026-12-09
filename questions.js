
const questions = [

    {
        expediteur: "service.client@amazon.fr",
        objet: "Confirmation de votre commande",
        message: `Bonjour,

Nous vous confirmons que votre commande a bien été enregistrée.

Vous pouvez retrouver le récapitulatif de vos achats dans votre espace client habituel.

Merci pour votre confiance.

L'équipe du service client`,
        douteux: false,
        explication: "Ce message est cohérent : il confirme une commande et invite à consulter son espace client habituel. Aucun renseignement personnel ou paiement supplémentaire n'est demandé."
    },

    {
        expediteur: "securite.banque@gmail.com",
        objet: "Votre compte sera bientôt bloqué !",
        message: `Madame, Monsieur,

Nous avons détecté une activité inhabituelle sur votre compte bancaire.

Pour éviter sa suspension définitive, veuillez confirmer immédiatement vos coordonnées bancaires en répondant à ce mail.

Sans réponse dans les 2 heures, votre compte sera bloqué.

Service sécurité`,
        douteux: true,
        explication: "Ce message est douteux. Une banque n'utilise normalement pas une adresse Gmail pour ses communications officielles. Il demande aussi des coordonnées bancaires et exerce une pression avec une menace de blocage."
    },

    {
        expediteur: "secretariat@ecole.be",
        objet: "Modification de l'horaire de demain",
        message: `Bonjour,

Nous vous informons que le cours de mathématiques prévu demain commencera exceptionnellement à 10h00 au lieu de 9h00.

Cette modification concerne uniquement le groupe de 6e.

Merci de prendre note de ce changement.

Bien à vous,
Le secrétariat`,
        douteux: false,
        explication: "Le message contient une information scolaire précise et cohérente. Il ne demande aucune donnée personnelle, aucun paiement et ne contient aucune demande inhabituelle."
    },

    {
        expediteur: "livraison@colis-suivi-info.com",
        objet: "Votre colis est bloqué",
        message: `Bonjour,

La livraison de votre colis n'a pas pu être effectuée.

Des frais de 1,99 € sont nécessaires pour relancer votre livraison.

Veuillez effectuer le paiement rapidement afin d'éviter le retour de votre colis à l'expéditeur.

Merci de votre compréhension.

Service livraison`,
        douteux: true,
        explication: "Ce message est douteux. Il réclame un petit paiement inattendu pour débloquer un colis et utilise un domaine qui ne correspond pas clairement à un transporteur officiel."
    },

    {
        expediteur: "bibliotheque@ville.be",
        objet: "Rappel : retour de votre livre",
        message: `Bonjour,

Nous vous rappelons que le livre emprunté à la bibliothèque doit être rendu avant le 15 décembre.

Vous pouvez le déposer directement à l'accueil pendant les heures d'ouverture.

Merci et bonne journée.

L'équipe de la bibliothèque`,
        douteux: false,
        explication: "Ce mail est cohérent. Il s'agit d'un rappel classique concernant un emprunt. Il ne demande aucune information sensible et ne cherche pas à provoquer une réaction urgente."
    },

    {
        expediteur: "cadeau@concours-gratuit.net",
        objet: "FÉLICITATIONS ! Vous avez gagné 1 000 € !",
        message: `Félicitations !

Vous avez été sélectionné parmi des milliers de participants pour gagner 1 000 €.

Pour recevoir votre récompense, nous avons simplement besoin de votre nom complet, de votre adresse et de vos coordonnées bancaires.

Attention : vous avez seulement 30 minutes pour réclamer votre cadeau !

L'équipe des gagnants`,
        douteux: true,
        explication: "Ce mail est douteux. Il annonce un gain inattendu, demande des informations personnelles et bancaires et impose un délai très court. Ce sont plusieurs signes classiques d'une tentative d'arnaque."
    },

    {
        expediteur: "prof.maths@ecole.be",
        objet: "Travail à préparer pour vendredi",
        message: `Bonjour à tous,

Pour le prochain cours, merci de terminer les exercices 12 à 18 de la page 45.

Pensez également à apporter votre calculatrice.

Le corrigé sera distribué en classe.

Bonne soirée,
Votre professeur de mathématiques`,
        douteux: false,
        explication: "Ce message ressemble à une communication scolaire habituelle. Les consignes sont précises et aucune demande suspecte n'est présente."
    },

    {
        expediteur: "support@compte-securise.net",
        objet: "Action obligatoire : vérifiez votre identité",
        message: `Bonjour,

Votre compte présente un problème de sécurité.

Notre équipe vous demande de transmettre votre mot de passe actuel afin de vérifier votre identité.

Cette procédure est obligatoire pour conserver l'accès à votre compte.

Merci de votre coopération.`,
        douteux: true,
        explication: "Ce message est douteux. Un service sérieux ne demande jamais de communiquer son mot de passe par mail. Il ne faut jamais transmettre cette information."
    },

    {
        expediteur: "inscriptions@formation.be",
        objet: "Confirmation de votre inscription",
        message: `Bonjour,

Nous avons bien reçu votre demande d'inscription à notre formation.

Votre dossier est complet et votre place est réservée.

Vous recevrez prochainement un second message avec les informations pratiques concernant le début des cours.

Cordialement,
Le service des inscriptions`,
        douteux: false,
        explication: "Ce message est cohérent. Il confirme une démarche déjà effectuée et ne demande aucune action inhabituelle. Il s'agit d'une communication administrative classique."
    },

    // DERNIÈRE QUESTION : UN SEUL PETIT DÉTAIL À REPÉRER !

    {
        expediteur: "secretariat@ec0le.be",
        objet: "Rappel concernant votre dossier scolaire",
        message: `Bonjour,

Nous vous informons que votre dossier scolaire a bien été mis à jour.

Vous pouvez consulter les informations habituelles concernant votre scolarité depuis votre espace personnel.

Aucune démarche supplémentaire n'est normalement nécessaire.

Nous vous souhaitons une excellente journée.

Bien cordialement,
Le secrétariat`,
        douteux: true,
        explication: "Attention au détail ! L'adresse de l'expéditeur est secretariat@ec0le.be. Le mot « école » contient ici un zéro à la place de la lettre O. C'est une imitation de l'adresse officielle secretariat@ecole.be. Le message paraît parfaitement normal, mais l'adresse est frauduleuse !"
    }

];
