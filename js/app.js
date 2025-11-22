document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    const menuList = document.getElementById('menu-list');
    const menuAdd = document.getElementById('menu-add');

    // Fonctions de navigation
    menuList.addEventListener('click', (e) => {
        e.preventDefault();
        loadClientList();
    });

    menuAdd.addEventListener('click', (e) => {
        e.preventDefault();
        loadAddClientForm();
    });

    // Charger par défaut la liste
    loadClientList();

    function loadClientList() {
        fetch('php/clients.php')
            .then(response => response.json())
            .then(data => {
                let html = '<h2>Liste des clients</h2>';
                html += '<table><thead><tr><th>ID</th><th>Nom</th><th>Email</th><th>Actions</th></tr></thead><tbody>';
                data.forEach(client => {
                    html += `<tr>
                        <td>${client.id}</td>
                        <td>${client.name}</td>
                        <td>${client.email}</td>
                        <td>
                          <button onclick="editClient(${client.id})">Modifier</button>
                          <button onclick="deleteClient(${client.id})">Supprimer</button>
                        </td>
                    </tr>`;
                });
                html += '</tbody></table>';
                main.innerHTML = html;
            })
            .catch(err => {
                main.innerHTML = '<p>Erreur lors du chargement de la liste.</p>';
                console.error(err);
            });
    }

    function loadAddClientForm() {
        let html = `<h2>Ajouter un client</h2>
            <form id="form-add">
                <label>Nom : <input type="text" name="name" required></label><br>
                <label>Email : <input type="email" name="email" required></label><br>
                <button type="submit">Ajouter</button>
            </form>`;
        main.innerHTML = html;

        document.getElementById('form-add').addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            fetch('php/add_client.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(result => {
                if (result.success) {
                    loadClientList();
                } else {
                    alert('Erreur : ' + result.message);
                }
            })
            .catch(err => alert('Erreur ajout client.'));
        });
    }

    window.editClient = function(id) {
        fetch(`php/edit_client.php?id=${id}`)
            .then(response => response.json())
            .then(client => {
                let html = `<h2>Modifier le client</h2>
                <form id="form-edit">
                    <input type="hidden" name="id" value="${client.id}">
                    <label>Nom : <input type="text" name="name" value="${client.name}" required></label><br>
                    <label>Email : <input type="email" name="email" value="${client.email}" required></label><br>
                    <button type="submit">Enregistrer</button>
                </form>`;
                main.innerHTML = html;

                document.getElementById('form-edit').addEventListener('submit', (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target);
                    fetch('php/edit_client.php', {
                        method: 'POST',
                        body: formData
                    })
                    .then(response => response.json())
                    .then(result => {
                        if (result.success) {
                            loadClientList();
                        } else {
                            alert('Erreur : ' + result.message);
                        }
                    })
                    .catch(err => alert('Erreur modification client.'));
                });
            })
            .catch(err => {
                alert('Erreur chargement client.');
                console.error(err);
            });
    };

    window.deleteClient = function(id) {
        if (!confirm('Supprimer ce client ?')) return;
        fetch('php/delete_client.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `id=${id}`
        })
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                loadClientList();
            } else {
                alert('Erreur : ' + result.message);
            }
        })
        .catch(err => alert('Erreur suppression client.'));
    };
});
