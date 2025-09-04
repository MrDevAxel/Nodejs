// email-sender.js
const nodemailer = require('nodemailer');

console.log("=== Configuration requise pour l'envoi d'email ===");
console.log("1. Remplacez 'votre_email@gmail.com' par votre adresse email");
console.log("2. Remplacez 'votre_mot_de_passe' par votre mot de passe d'application");
console.log("3. Pour Gmail, activez l'authentification à 2 facteurs et générez un mot de passe d'application");
console.log("4. Remplacez 'destinataire@email.com' par l'adresse du destinataire");
console.log("5. Exécutez à nouveau le script après avoir configuré ces paramètres\n");

// Configuration du transporteur (À CONFIGURER AVANT UTILISATION)
const transporter = nodemailer.createTransport({
    service: 'gmail', // ou autre service
    auth: {
        user: 'votre_email@gmail.com', // REMPLACER AVANT UTILISATION
        pass: 'votre_mot_de_passe'     // REMPLACER AVANT UTILISATION
    }
});

// Configuration de l'email (À CONFIGURER AVANT UTILISATION)
const mailOptions = {
    from: 'votre_email@gmail.com',     // REMPLACER AVANT UTILISATION
    to: 'destinataire@email.com',      // REMPLACER AVANT UTILISATION
    subject: 'Test Email depuis Node.js',
    text: 'Ceci est un email de test envoyé depuis Node.js!'
};

console.log("Pour envoyer un email, décommentez le code dans email-sender.js et configurez-le avec vos informations");
// Envoi de l'email
/*
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        return console.log('Erreur lors de l\'envoi de l\'email: ', error);
    }
    console.log('Email envoyé: ' + info.response);
});
*/