const form = document.getElementById('bankForm');

function resetForm() {
    form.reset();
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    const successModel = document.getElementById('successModal');
    const xbtn = successModel.querySelector('.x');
    const closeBtn = document.getElementsByClassName('close-btn')[0];

    closeBtn.addEventListener('click', function() {
        successModel.style.display = 'none';
        resetForm();
    });
    xbtn.addEventListener('click', function() {
        successModel.style.display = 'none';
        resetForm();
    });
    const champsOb = "Champ obligatoire";
    const dateNaissance = form.elements['date_naissance'].value;
    const email = form.elements['email'].value;
    const codeConfidentiel = form.elements['code_confidentiel'].value;
    let nom = form.elements['nom'].value;
    let prenom = form.elements['prenom'].value;


    let dateNaissanceError = document.getElementById('dateNaissanceError');
    let emailError = document.getElementById('emailError');
    let codeConfidentielError = document.getElementById('codeConfidentielError');
    let isValid = true;
   

    if (nom == '') {
        document.getElementById('nomError').innerText = champsOb;
        isValid = false;
    } else {
        nom = nom.toUpperCase();
    }
    
    if (prenom == '') {
        document.getElementById('prenomError').innerText = champsOb;
        isValid = false;
    } else {
        prenom = prenom.charAt(0).toUpperCase() + prenom.slice(1).toLowerCase();

    }
    console.log(nom, prenom); 

    isValid = false;
    if (dateNaissance == '') {
        dateNaissanceError.innerText = champsOb;
        isValid = false;
    } 
    else if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dateNaissance)) {
    dateNaissanceError.textContent = 'Format invalide (JJ/MM/AAAA)';
    isValid = false;
    } else {
        // point de bonus pour la validation de la date en plus du format pour Rohid Safi :D 
        const parties = dateNaissance.split('/');
        const jour = parseInt(parties[0], 10);
        const mois = parseInt(parties[1], 10);
        const annee = parseInt(parties[2], 10);
        try {            
            if (isNaN(jour) || isNaN(mois) || isNaN(annee)) {
                throw new Error('Date invalide');
            }
        const date = new Date(annee, mois - 1, jour);
    
        
        const dateValide =
            date.getFullYear() === annee &&
            date.getMonth() === mois - 1 &&
            date.getDate() === jour;

        if (!dateValide) {
            dateNaissanceError.textContent = 'Date invalide';
            isValid = false;
        }
    } catch (error) {
        dateNaissanceError.textContent = 'Date invalide';
        isValid = false;
    }}

    
    if (email == '') {
        emailError.innerText = champsOb;
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.innerText = 'Email invalide';
        isValid = false;
    }
    if (codeConfidentiel == '') {
        codeConfidentielError.innerText = champsOb;
        isValid = false;
    }else if (!/^FR\d{5}[A-Z._-]{3}x$/.test(codeConfidentiel)) {
    codeConfidentielError.innerText = "FR puis 5 chiffres puis 3 lettres majuscules et x en suffixe (Format: FR12345ABCx)";
    isValid = false;    
    }

    if (isValid) {
        successModel.style.display = 'block';
    }
    console.log(form.elements);
});