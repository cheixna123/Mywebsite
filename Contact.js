// script.js
function validateForm() {
    // Récupérer les valeurs des champs
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var message = document.getElementById('message').value;

    // Vérifier si les champs sont vides
    if (name === "" || email === "" || message === "") {
        document.getElementById('errorMessage').innerText = "Tous les champs doivent être remplis.";
        return false;
    }

    // Vérifier si l'email est valide
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailPattern.test(email)) {
        document.getElementById('errorMessage').innerText = "L'email n'est pas valide.";
        return false;
    }

    // Si tout est valide, on peut soumettre le formulaire
    document.getElementById('errorMessage').innerText = "";
    alert("Formulaire soumis avec succès !");
    return true;
}
